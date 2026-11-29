-- ==============================================================================
-- PicMe Phase 1 - Complete Database Schema & Row Level Security (RLS)
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Role Enums
do $$ begin
    create type user_role as enum ('customer', 'photographer');
exception
    when duplicate_object then null;
end $$;

do $$ begin
    create type tag_category as enum ('moment', 'vibe', 'scene');
exception
    when duplicate_object then null;
end $$;

do $$ begin
    create type booking_status as enum ('pending', 'accepted', 'declined', 'completed', 'cancelled');
exception
    when duplicate_object then null;
end $$;

-- 1. Profiles Table (Linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role user_role not null default 'customer',
  full_name text not null,
  avatar_url text,
  phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. Photographer Profiles Table
create table if not exists public.photographer_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  bio text,
  equipment text not null, -- e.g. "iPhone 15 Pro Max", "Fujifilm X-T4"
  area text not null,      -- e.g. "สยาม / จุฬาฯ", "ม.เกษตร", "เชียงใหม่"
  rating_avg numeric(3,2) default 0.0,
  reviews_count integer default 0,
  is_verified boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Tags Table (Moment / Vibe / Scene)
create table if not exists public.tags (
  id uuid primary key default uuid_generate_v4(),
  category tag_category not null,
  name text not null unique,       -- e.g. "graduation", "film", "cafe"
  label_th text not null,          -- e.g. "รับปริญญา", "โทนฟิล์ม", "คาเฟ่"
  created_at timestamptz default now()
);

-- 4. Photographer Signature Tags (Max 5 per photographer)
create table if not exists public.photographer_tags (
  id uuid primary key default uuid_generate_v4(),
  photographer_id uuid not null references public.photographer_profiles(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  created_at timestamptz default now(),
  unique (photographer_id, tag_id)
);

-- 5. Portfolio Items Table
create table if not exists public.portfolio_items (
  id uuid primary key default uuid_generate_v4(),
  photographer_id uuid not null references public.photographer_profiles(id) on delete cascade,
  image_url text not null,
  thumbnail_url text,
  caption text,
  created_at timestamptz default now()
);

-- 6. Portfolio Item Tags Table (linking photo to tags)
create table if not exists public.portfolio_item_tags (
  portfolio_item_id uuid not null references public.portfolio_items(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (portfolio_item_id, tag_id)
);

-- 7. Packages Table
create table if not exists public.packages (
  id uuid primary key default uuid_generate_v4(),
  photographer_id uuid not null references public.photographer_profiles(id) on delete cascade,
  name text not null,              -- e.g. "มินิเซ็ต 1 ชม.", "รับปริญญาครึ่งวัน"
  description text,
  duration_hours numeric(3,1) not null,
  edited_photos_count integer not null,
  price_thb integer not null,
  created_at timestamptz default now()
);

-- 8. Bookings Table
create table if not exists public.bookings (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  photographer_id uuid not null references public.photographer_profiles(id) on delete cascade,
  package_id uuid not null references public.packages(id),
  booking_date date not null,
  booking_time time not null,
  location text not null,
  notes text,
  reference_images text[] default '{}',
  status booking_status not null default 'pending',
  decline_reason text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 9. Reviews Table
create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  booking_id uuid not null unique references public.bookings(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  photographer_id uuid not null references public.photographer_profiles(id) on delete cascade,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text,
  photos text[] default '{}',
  style_match boolean not null default true,
  reply_text text,
  replied_at timestamptz,
  created_at timestamptz default now()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

alter table public.profiles enable row level security;
alter table public.photographer_profiles enable row level security;
alter table public.tags enable row level security;
alter table public.photographer_tags enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.portfolio_item_tags enable row level security;
alter table public.packages enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;

-- Profiles: Public read, self write
create policy "Profiles are viewable by everyone" on public.profiles
  for select using (true);

create policy "Users can insert their own profile" on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update their own profile" on public.profiles
  for update using (auth.uid() = id);

-- Photographer Profiles: Public read, self write
create policy "Photographer profiles viewable by everyone" on public.photographer_profiles
  for select using (true);

create policy "Photographers can insert their own profile" on public.photographer_profiles
  for insert with check (auth.uid() = id);

create policy "Photographers can update their own profile" on public.photographer_profiles
  for update using (auth.uid() = id);

-- Tags: Public read
create policy "Tags viewable by everyone" on public.tags
  for select using (true);

-- Photographer Tags: Public read, self write
create policy "Photographer tags viewable by everyone" on public.photographer_tags
  for select using (true);

create policy "Photographers manage their own tags" on public.photographer_tags
  for all using (auth.uid() = photographer_id);

-- Portfolio Items: Public read, self write
create policy "Portfolio items viewable by everyone" on public.portfolio_items
  for select using (true);

create policy "Photographers manage their own portfolio" on public.portfolio_items
  for all using (auth.uid() = photographer_id);

-- Portfolio Item Tags: Public read, self write
create policy "Portfolio item tags viewable by everyone" on public.portfolio_item_tags
  for select using (true);

create policy "Photographers manage their own portfolio item tags" on public.portfolio_item_tags
  for all using (
    exists (
      select 1 from public.portfolio_items
      where id = portfolio_item_tags.portfolio_item_id
      and photographer_id = auth.uid()
    )
  );

-- Packages: Public read, self write
create policy "Packages viewable by everyone" on public.packages
  for select using (true);

create policy "Photographers manage their own packages" on public.packages
  for all using (auth.uid() = photographer_id);

-- Bookings: Visible only to customer and photographer
create policy "Bookings viewable by participant" on public.bookings
  for select using (auth.uid() = customer_id or auth.uid() = photographer_id);

create policy "Customers can create bookings" on public.bookings
  for insert with check (auth.uid() = customer_id);

create policy "Participants can update booking" on public.bookings
  for update using (auth.uid() = customer_id or auth.uid() = photographer_id);

-- Reviews: Public read, insert only by completed booking customer
create policy "Reviews viewable by everyone" on public.reviews
  for select using (true);

create policy "Customers of completed bookings can leave review" on public.reviews
  for insert with check (
    auth.uid() = customer_id and
    exists (
      select 1 from public.bookings
      where id = reviews.booking_id
      and customer_id = auth.uid()
      and status = 'completed'
    )
  );

create policy "Customers can update their review" on public.reviews
  for update using (auth.uid() = customer_id);

create policy "Photographers can reply to review" on public.reviews
  for update using (auth.uid() = photographer_id)
  with check (auth.uid() = photographer_id);

-- ==============================================================================
-- Storage Buckets Configuration (Run in Supabase Storage SQL editor if needed)
-- ==============================================================================
insert into storage.buckets (id, name, public) 
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public) 
values ('references', 'references', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public) 
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- Function to handle new user profile registration
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'PicMe User'),
    coalesce(new.raw_user_meta_data->>'avatar_url', ''),
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'customer')
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

-- Trigger on auth.users
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
