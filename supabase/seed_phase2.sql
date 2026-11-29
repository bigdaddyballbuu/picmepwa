-- ==============================================================================
-- PicMe Phase 2 - Realistic Seed Data (supabase/seed_phase2.sql)
-- ==============================================================================

-- 1. Insert Admin profile
insert into public.profiles (id, role, full_name, avatar_url, phone) values
  ('ffffffff-ffff-ffff-ffff-000000000001', 'admin', 'ผู้ดูแลระบบ PicMe (Admin)', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80', '0800000000')
on conflict (id) do update set role = 'admin';

-- 2. Ensure Phase 1 Photographers are 'approved'
update public.photographer_profiles
set approval_status = 'approved',
    approved_at = now()
where id in (
  'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
  'aaaaaaaa-aaaa-aaaa-aaaa-000000000002',
  'aaaaaaaa-aaaa-aaaa-aaaa-000000000003',
  'aaaaaaaa-aaaa-aaaa-aaaa-000000000004',
  'aaaaaaaa-aaaa-aaaa-aaaa-000000000005'
);

-- 3. Add an unapproved/pending photographer for Admin Testing
insert into public.profiles (id, role, full_name, avatar_url, phone) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000099', 'photographer', 'เก้า ชัตเตอร์ (Kao Shutter)', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80', '0898887777')
on conflict (id) do nothing;

insert into public.photographer_profiles (id, bio, equipment, area, rating_avg, reviews_count, is_verified, approval_status, id_card_url) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000099', 'ช่างภาพหน้าใหม่ ถ่ายโพรไฟล์นิสิต ม.ธรรมศาสตร์ รังสิต โทนสตรีทคลีนๆ', 'Sony A6400 + Sigma 30mm f/1.4', 'ม.ธรรมศาสตร์ รังสิต', 0.0, 0, false, 'pending', 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80')
on conflict (id) do nothing;

-- 4. Set default weekly availability for Focus CMU (Photographer P1)
insert into public.photographer_availability (photographer_id, day_of_week, start_time, end_time, is_active) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 0, '09:00:00', '18:00:00', true), -- Sun
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 5, '13:00:00', '19:00:00', true), -- Fri
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 6, '08:00:00', '18:30:00', true)  -- Sat
on conflict do nothing;

-- 5. Set a blocked date for Focus CMU
insert into public.photographer_blocked_dates (photographer_id, blocked_date, reason) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', '2026-12-25', 'ติดถ่ายงานสัมมนาเต็มวัน')
on conflict do nothing;

-- 6. Insert an 'accepted' booking between Customer C1 and Photographer P1 with active Chat
insert into public.bookings (
  id,
  customer_id,
  photographer_id,
  package_id,
  booking_date,
  booking_time,
  location,
  notes,
  status,
  delivery_deadline
) values (
  'bbbbbbbb-bbbb-bbbb-bbbb-000000000003',
  'cccccccc-cccc-cccc-cccc-000000000001', -- Ploy (Customer)
  'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', -- Focus (Photographer)
  (select id from public.packages where photographer_id = 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001' limit 1),
  '2026-12-05',
  '15:00:00',
  'อ่างแก้ว ม.เชียงใหม่',
  'ถ่ายรูปรับปริญญานอกรอบกับครอบครัวครับ',
  'accepted',
  now() + interval '5 days'
) on conflict (id) do nothing;

-- 7. Insert Chat Messages for the accepted booking
insert into public.messages (id, booking_id, sender_id, body, created_at, read_at) values
  ('mmmmmmmm-mmmm-mmmm-mmmm-000000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003', 'cccccccc-cccc-cccc-cccc-000000000001', 'สวัสดีครับพี่โฟกัส นัดเจอกันแถวลานจอดรถอ่างแก้วได้ไหมครับ', now() - interval '2 hours', now() - interval '1 hour'),
  ('mmmmmmmm-mmmm-mmmm-mmmm-000000000002', 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'สวัสดีครับน้องพลอย ได้เลยครับ เดี๋ยวพี่เตรียมเลนส์พอร์ตเทรตไปให้ครับผม!', now() - interval '1 hour', null)
on conflict (id) do nothing;

-- 8. Notifications
insert into public.notifications (user_id, booking_id, type, title, body) values
  ('cccccccc-cccc-cccc-cccc-000000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003', 'booking_accepted', 'ช่างภาพยืนยันคิวงานแล้ว!', 'คุณโฟกัสตอบรับคิวงานวันที่ 5 ธ.ค. 2026 แล้ว ตอนนี้คุณสามารถแชทคุยรายละเอียดได้เลย'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003', 'new_message', 'มีข้อความใหม่', 'พลอย: นัดเจอกันแถวลานจอดรถอ่างแก้วได้ไหมครับ')
on conflict do nothing;
