-- ==============================================================================
-- PicMe Phase 2 - Realistic Seed Data (supabase/seed_phase2.sql)
-- ==============================================================================

-- 0. Ensure corresponding auth.users rows exist for seed profiles (satisfies profiles_id_fkey)
insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at) values
  ('ffffffff-ffff-ffff-ffff-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'admin@picme.local', '', now(), '{"provider":"email","providers":["email"]}', '{"full_name":"ผู้ดูแลระบบ PicMe (Admin)","role":"admin"}', now(), now()),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'focus@picme.local', '', now(), '{"provider":"email","providers":["email"]}', '{"full_name":"โฟกัส มช. (Focus)","role":"photographer"}', now(), now()),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'oat@picme.local', '', now(), '{"provider":"email","providers":["email"]}', '{"full_name":"โอ๊ต สแน็ป (Oat Snap)","role":"photographer"}', now(), now()),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'mint@picme.local', '', now(), '{"provider":"email","providers":["email"]}', '{"full_name":"มินท์ พาสเทล (Mint Pastel)","role":"photographer"}', now(), now()),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'non@picme.local', '', now(), '{"provider":"email","providers":["email"]}', '{"full_name":"นนท์ ฟิล์มเดย์ (Non Film)","role":"photographer"}', now(), now()),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'belle@picme.local', '', now(), '{"provider":"email","providers":["email"]}', '{"full_name":"เบลล์ ซันเซ็ท (Belle Sunset)","role":"photographer"}', now(), now()),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000099', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'kao@picme.local', '', now(), '{"provider":"email","providers":["email"]}', '{"full_name":"เก้า ชัตเตอร์ (Kao Shutter)","role":"photographer"}', now(), now()),
  ('cccccccc-cccc-cccc-cccc-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'ploy@picme.local', '', now(), '{"provider":"email","providers":["email"]}', '{"full_name":"พลอย นิสิตจุฬาฯ","role":"customer"}', now(), now())
on conflict (id) do nothing;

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

-- Ensure Focus CMU photographer_profile & package exist (in case Phase 1 seed.sql wasn't run)
insert into public.photographer_profiles (id, bio, equipment, area, rating_avg, reviews_count, is_verified, approval_status) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'ถ่ายด้วย iPhone 15 Pro Max โทนคลีนๆ ฟีลมินิมอล คุมโทนไอจี เน้นแคนดิดไม่เกร็ง สอนโพสท์ท่าตลอดการถ่ายครับ', 'iPhone 15 Pro Max', 'ม.ขอนแก่น (กังสดาล / หลังมอ)', 4.95, 24, true, 'approved')
on conflict (id) do nothing;

insert into public.packages (id, photographer_id, name, description, duration_hours, edited_photos_count, price_thb) values
  ('55555555-5555-5555-5555-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'ควิกสแน็ป 15 นาที (ชิลคาเฟ่)', 'ถ่ายเล่นเช็คอิน คุมโทนไอจี แต่งโทนสวยส่งไวใน 15 นาที', 0.25, 10, 59)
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
  ('dddddddd-dddd-dddd-dddd-000000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003', 'cccccccc-cccc-cccc-cccc-000000000001', 'สวัสดีครับพี่โฟกัส นัดเจอกันแถวลานจอดรถอ่างแก้วได้ไหมครับ', now() - interval '2 hours', now() - interval '1 hour'),
  ('dddddddd-dddd-dddd-dddd-000000000002', 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'สวัสดีครับน้องพลอย ได้เลยครับ เดี๋ยวพี่เตรียมเลนส์พอร์ตเทรตไปให้ครับผม!', now() - interval '1 hour', null)
on conflict (id) do nothing;

-- 8. Notifications
insert into public.notifications (user_id, booking_id, type, title, body) values
  ('cccccccc-cccc-cccc-cccc-000000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003', 'booking_accepted', 'ช่างภาพยืนยันคิวงานแล้ว!', 'คุณโฟกัสตอบรับคิวงานวันที่ 5 ธ.ค. 2026 แล้ว ตอนนี้คุณสามารถแชทคุยรายละเอียดได้เลย'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003', 'new_message', 'มีข้อความใหม่', 'พลอย: นัดเจอกันแถวลานจอดรถอ่างแก้วได้ไหมครับ')
on conflict do nothing;
