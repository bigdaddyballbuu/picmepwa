-- ==============================================================================
-- PicMe Phase 2 - Database Migration (002_phase2_schema.sql)
-- ==============================================================================

-- 1. Extend user_role enum to include 'admin'
alter type public.user_role add value if not exists 'admin';

-- 2. Extend booking_status enum
alter type public.booking_status add value if not exists 'reschedule_requested';

-- 3. Extend photographer_profiles for Admin verification
do $$ begin
  create type photographer_approval_status as enum ('pending', 'approved', 'rejected');
exception
  when duplicate_object then null;
end $$;

alter table public.photographer_profiles 
  add column if not exists approval_status photographer_approval_status not null default 'pending',
  add column if not exists id_card_url text,
  add column if not exists approved_at timestamptz,
  add column if not exists approved_by uuid references public.profiles(id);

-- Update seed photographers to 'approved' so they remain visible
update public.photographer_profiles set approval_status = 'approved' where approval_status = 'pending';

-- 4. Extend bookings for Phase 2 Delivery, Deadlines, Rescheduling & Cancellation
alter table public.bookings
  add column if not exists delivery_deadline timestamptz,
  add column if not exists delivery_photos_preview text[] default '{}',
  add column if not exists delivery_photos_original text[] default '{}',
  add column if not exists delivered_at timestamptz,
  add column if not exists confirmed_at timestamptz,
  add column if not exists cancelled_by uuid references public.profiles(id),
  add column if not exists cancelled_at timestamptz,
  add column if not exists cancel_reason text,
  add column if not exists reschedule_proposed_by uuid references public.profiles(id),
  add column if not exists reschedule_proposed_date date,
  add column if not exists reschedule_proposed_time time,
  add column if not exists reschedule_reason text;

-- 5. Chat Messages Table
create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text,
  image_url text,
  read_at timestamptz,
  created_at timestamptz default now()
);

-- Index for speedy chat retrieval and unread counters
create index if not exists idx_messages_booking_created on public.messages(booking_id, created_at asc);
create index if not exists idx_messages_unread on public.messages(booking_id, sender_id, read_at) where read_at is null;

-- 6. Photographer Availability & Blocked Dates
create table if not exists public.photographer_availability (
  id uuid primary key default uuid_generate_v4(),
  photographer_id uuid not null references public.photographer_profiles(id) on delete cascade,
  day_of_week integer not null check (day_of_week between 0 and 6), -- 0=Sunday, 6=Saturday
  start_time time not null,
  end_time time not null,
  is_active boolean not null default true,
  check (start_time < end_time),
  unique (photographer_id, day_of_week, start_time, end_time)
);

create table if not exists public.photographer_blocked_dates (
  id uuid primary key default uuid_generate_v4(),
  photographer_id uuid not null references public.photographer_profiles(id) on delete cascade,
  blocked_date date not null,
  reason text,
  created_at timestamptz default now(),
  unique (photographer_id, blocked_date)
);

-- 7. Double-booking Prevention Server-Side Trigger/Function
create or replace function public.check_photographer_booking_conflict()
returns trigger as $$
begin
  if new.status::text not in ('pending', 'accepted', 'reschedule_requested') then
    return new;
  end if;

  -- Disallow if there is an existing pending, accepted, or reschedule_requested booking at the exact same date and time
  if exists (
    select 1 from public.bookings
    where photographer_id = new.photographer_id
      and booking_date = new.booking_date
      and booking_time = new.booking_time
      and status in ('pending', 'accepted', 'reschedule_requested')
      and id <> coalesce(new.id, '00000000-0000-0000-0000-000000000000'::uuid)
  ) then
    raise exception 'ช่างภาพมีนัดหมายในช่วงวันและเวลานี้แล้ว กรุณาเลือกช่วงเวลาอื่น'
      using errcode = '23P01'; -- exclusion_violation
  end if;

  -- Disallow if date is explicitly blocked by photographer
  if exists (
    select 1 from public.photographer_blocked_dates
    where photographer_id = new.photographer_id
      and blocked_date = new.booking_date
  ) then
    raise exception 'ช่างภาพปิดรับคิวงานในวันที่เลือกนี้'
      using errcode = '23P01';
  end if;

  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_prevent_double_booking on public.bookings;
create trigger trg_prevent_double_booking
  before insert or update of booking_date, booking_time, photographer_id, status
  on public.bookings
  for each row
  execute function public.check_photographer_booking_conflict();

-- 8. Notifications Table
do $$ begin
  create type notification_type as enum (
    'booking_requested',
    'booking_accepted',
    'booking_declined',
    'booking_rescheduled',
    'booking_cancelled',
    'booking_reminder_24h',
    'new_message',
    'photos_delivered',
    'photos_confirmed'
  );
exception
  when duplicate_object then null;
end $$;

create table if not exists public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  booking_id uuid references public.bookings(id) on delete cascade,
  type notification_type not null,
  title text not null,
  body text not null,
  is_read boolean not null default false,
  read_at timestamptz,
  created_at timestamptz default now()
);

create index if not exists idx_notifications_user_unread on public.notifications(user_id, is_read, created_at desc);

-- 9. Reports & User Blocking Tables
do $$ begin
  create type report_target_type as enum ('profile', 'review', 'portfolio_item', 'message');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type report_status as enum ('pending', 'resolved', 'dismissed');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.reports (
  id uuid primary key default uuid_generate_v4(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_type report_target_type not null,
  target_id uuid not null,
  reason text not null,
  status report_status not null default 'pending',
  admin_notes text,
  resolved_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.blocked_users (
  id uuid primary key default uuid_generate_v4(),
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) FOR PHASE 2 TABLES
-- ==============================================================================

alter table public.messages enable row level security;
alter table public.photographer_availability enable row level security;
alter table public.photographer_blocked_dates enable row level security;
alter table public.notifications enable row level security;
alter table public.reports enable row level security;
alter table public.blocked_users enable row level security;

-- Messages:
-- Only customer and photographer of accepted/completed booking can view messages.
-- Blocked users cannot message each other.
create policy "Messages viewable by booking participants" on public.messages
  for select using (
    exists (
      select 1 from public.bookings b
      where b.id = messages.booking_id
        and (b.customer_id = auth.uid() or b.photographer_id = auth.uid())
    )
  );

create policy "Messages insertable only if booking accepted and not expired" on public.messages
  for insert with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.bookings b
      where b.id = messages.booking_id
        and (b.customer_id = auth.uid() or b.photographer_id = auth.uid())
        and b.status in ('accepted', 'completed')
        -- Read-only 14 days after completion
        and (
          b.status <> 'completed' 
          or b.updated_at >= (now() - interval '14 days')
        )
    )
    -- Block check
    and not exists (
      select 1 from public.blocked_users bu
      join public.bookings b on b.id = messages.booking_id
      where (
        (bu.blocker_id = b.customer_id and bu.blocked_id = b.photographer_id)
        or
        (bu.blocker_id = b.photographer_id and bu.blocked_id = b.customer_id)
      )
    )
  );

create policy "Messages updatable by recipient to mark read" on public.messages
  for update using (
    exists (
      select 1 from public.bookings b
      where b.id = messages.booking_id
        and (b.customer_id = auth.uid() or b.photographer_id = auth.uid())
        and messages.sender_id <> auth.uid()
    )
  );

-- Availability & Blocked dates: Public select, photographer self write
create policy "Availability viewable by everyone" on public.photographer_availability
  for select using (true);
create policy "Photographers manage availability" on public.photographer_availability
  for all using (auth.uid() = photographer_id);

create policy "Blocked dates viewable by everyone" on public.photographer_blocked_dates
  for select using (true);
create policy "Photographers manage blocked dates" on public.photographer_blocked_dates
  for all using (auth.uid() = photographer_id);

-- Notifications: User view & update own notifications
create policy "Users view their own notifications" on public.notifications
  for select using (auth.uid() = user_id);
create policy "Users update their own notifications" on public.notifications
  for update using (auth.uid() = user_id);

-- Reports: Authenticated user insert own, Admin view all
create policy "Users can submit reports" on public.reports
  for insert with check (auth.uid() = reporter_id);
create policy "Admins can view and manage reports" on public.reports
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role::text = 'admin'
    )
  );

-- Blocked users: Self select, insert, delete
create policy "Users manage blocked list" on public.blocked_users
  for all using (auth.uid() = blocker_id);

-- Storage bucket for private delivery originals & previews
insert into storage.buckets (id, name, public) 
values ('booking-deliveries-private', 'booking-deliveries-private', false)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public) 
values ('booking-deliveries-preview', 'booking-deliveries-preview', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public) 
values ('chat-attachments', 'chat-attachments', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public) 
values ('photographer-verification', 'photographer-verification', false)
on conflict (id) do nothing;
