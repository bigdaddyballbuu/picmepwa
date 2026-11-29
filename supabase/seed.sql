-- ==============================================================================
-- PicMe Phase 1 - Realistic Thai Seed Data
-- ==============================================================================

-- 1. Insert Moment / Vibe / Scene Tags
insert into public.tags (id, category, name, label_th) values
  -- Moments
  ('11111111-1111-1111-1111-000000000001', 'moment', 'graduation', 'รับปริญญา'),
  ('11111111-1111-1111-1111-000000000002', 'moment', 'profile', 'โพรไฟล์ / พอร์ต'),
  ('11111111-1111-1111-1111-000000000003', 'moment', 'couple', 'คู่รัก / แฟน'),
  ('11111111-1111-1111-1111-000000000004', 'moment', 'friends', 'แก๊งเพื่อน'),
  ('11111111-1111-1111-1111-000000000005', 'moment', 'concert', 'คอนเสิร์ต / เฟส'),
  ('11111111-1111-1111-1111-000000000006', 'moment', 'cafe', 'คาเฟ่ฮ็อปปิ้ง'),
  ('11111111-1111-1111-1111-000000000007', 'moment', 'product', 'สินค้า / รีวิว'),

  -- Vibes
  ('22222222-2222-2222-2222-000000000001', 'vibe', 'film', 'โทนฟิล์ม'),
  ('22222222-2222-2222-2222-000000000002', 'vibe', 'pastel', 'พาสเทล / คลีน'),
  ('22222222-2222-2222-2222-000000000003', 'vibe', 'candid', 'แคนดิด เผลอๆ'),
  ('22222222-2222-2222-2222-000000000004', 'vibe', 'cinematic', 'ซีเนมาติก'),
  ('22222222-2222-2222-2222-000000000005', 'vibe', 'street', 'สตรีท แฟชั่น'),
  ('22222222-2222-2222-2222-000000000006', 'vibe', 'night_lights', 'แสงไฟกลางคืน'),
  ('22222222-2222-2222-2222-000000000007', 'vibe', 'golden_hour', 'แสงเย็น ซันเซ็ต'),
  ('22222222-2222-2222-2222-000000000008', 'vibe', 'fun', 'สดใส สนุกสนาน'),

  -- Scenes
  ('33333333-3333-3333-3333-000000000001', 'scene', 'university', 'มหาวิทยาลัย'),
  ('33333333-3333-3333-3333-000000000002', 'scene', 'cafe', 'คาเฟ่'),
  ('33333333-3333-3333-3333-000000000003', 'scene', 'nature', 'ริมทะเล / ธรรมชาติ'),
  ('33333333-3333-3333-3333-000000000004', 'scene', 'old_town', 'เมืองเก่า / ตลาด'),
  ('33333333-3333-3333-3333-000000000005', 'scene', 'studio', 'สตูดิโอ'),
  ('33333333-3333-3333-3333-000000000006', 'scene', 'city', 'สยาม / ใจกลางเมือง')
on conflict (id) do nothing;

-- 2. Mock 5 Photographers
-- Photographers IDs
-- P1: aaaaaaaa-aaaa-aaaa-aaaa-000000000001 (Focus CMU - iPhone 15 Pro Max)
-- P2: aaaaaaaa-aaaa-aaaa-aaaa-000000000002 (Oat Snap - Fujifilm X-T4)
-- P3: aaaaaaaa-aaaa-aaaa-aaaa-000000000003 (Mint Pastel - Sony A7C)
-- P4: aaaaaaaa-aaaa-aaaa-aaaa-000000000004 (Non FilmDay - Ricoh GR IIIx)
-- P5: aaaaaaaa-aaaa-aaaa-aaaa-000000000005 (Belle Sunset - Canon EOS R6)

-- Mock Customer ID
-- C1: cccccccc-cccc-cccc-cccc-000000000001 (Ploy Student)

insert into public.profiles (id, role, full_name, avatar_url, phone) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'photographer', 'โฟกัส มช. (Focus)', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80', '0811111111'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', 'photographer', 'โอ๊ต สแน็ป (Oat Snap)', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80', '0822222222'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', 'photographer', 'มินท์ พาสเทล (Mint Pastel)', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80', '0833333333'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', 'photographer', 'นนท์ ฟิล์มเดย์ (Non Film)', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80', '0844444444'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', 'photographer', 'เบลล์ ซันเซ็ท (Belle Sunset)', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80', '0855555555'),
  ('cccccccc-cccc-cccc-cccc-000000000001', 'customer', 'พลอย นิสิตจุฬาฯ', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&auto=format&fit=crop&q=80', '0899999999')
on conflict (id) do nothing;

insert into public.photographer_profiles (id, bio, equipment, area, rating_avg, reviews_count, is_verified) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'ถ่ายด้วย iPhone 15 Pro Max โทนคลีนๆ ฟีลมินิมอล คุมโทนไอจี เน้นแคนดิดไม่เกร็ง สอนโพสท์ท่าตลอดการถ่ายครับ', 'iPhone 15 Pro Max', 'ม.เชียงใหม่ / นิมมาน', 4.95, 24, true),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', 'ฟิล์มสตรีท ซีเนมาติก สยามจุฬาฯ ถ่ายสนุก เป็นกันเอง ได้ฟีลหว่องกาไวและภาพแนวเกาหลี', 'Fujifilm X-T4 + 35mm f/1.4', 'สยาม / จุฬาฯ / สามย่าน', 4.90, 18, true),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', 'เน้นโทนหวานพาสเทล ละมุนตา ผิวสว่างออร่า สำหรับสาวๆ ที่ชอบถ่ายคาเฟ่และรับปริญญาเดี่ยว', 'Sony A7C + 50mm f/1.4 GM', 'ม.เกษตร / อารีย์ / คาเฟ่กรุงเทพฯ', 5.00, 31, true),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', 'สายฟิล์มแนวสตรีท ตลาดน้อย เยาวราช ถ่ายฟีลเพื่อนไปเที่ยวด้วยกัน รูปแคนดิดธรรมชาติ 100%', 'Ricoh GR IIIx + iPhone 14 Pro', 'พระนคร / ท่ามหาราช / เยาวราช', 4.88, 15, true),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', 'เชี่ยวชาญแสงเย็น ริมทะเล ซันเซ็ต อบอุ่นโรแมนติก รูปสวยไม่ต้องลุ้น พกพรอพแถมให้ฟรีค่ะ', 'Canon EOS R6 + 85mm f/1.4', 'บางแสน / ศาลายา / ริมทะเล', 4.92, 27, true)
on conflict (id) do nothing;

-- 3. Signature Tags (Up to 5 per photographer)
insert into public.photographer_tags (photographer_id, tag_id) values
  -- P1 Focus
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', '11111111-1111-1111-1111-000000000001'), -- รับปริญญา
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', '22222222-2222-2222-2222-000000000001'), -- โทนฟิล์ม
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', '22222222-2222-2222-2222-000000000003'), -- แคนดิด
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', '33333333-3333-3333-3333-000000000001'), -- มหาวิทยาลัย
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', '33333333-3333-3333-3333-000000000002'), -- คาเฟ่
  -- P2 Oat
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', '22222222-2222-2222-2222-000000000005'), -- สตรีท
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', '22222222-2222-2222-2222-000000000006'), -- แสงไฟกลางคืน
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', '22222222-2222-2222-2222-000000000004'), -- ซีเนมาติก
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', '33333333-3333-3333-3333-000000000006'), -- สยาม/ในเมือง
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', '11111111-1111-1111-1111-000000000004'), -- แก๊งเพื่อน
  -- P3 Mint
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', '22222222-2222-2222-2222-000000000002'), -- พาสเทล
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', '11111111-1111-1111-1111-000000000002'), -- โพรไฟล์
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', '11111111-1111-1111-1111-000000000003'), -- แฟน
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', '33333333-3333-3333-3333-000000000002'), -- คาเฟ่
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', '33333333-3333-3333-3333-000000000005'), -- สตูดิโอ
  -- P4 Non
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', '22222222-2222-2222-2222-000000000001'), -- โทนฟิล์ม
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', '33333333-3333-3333-3333-000000000004'), -- เมืองเก่า
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', '22222222-2222-2222-2222-000000000003'), -- แคนดิด
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', '11111111-1111-1111-1111-000000000001'), -- รับปริญญา
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', '22222222-2222-2222-2222-000000000007'), -- แสงเย็น
  -- P5 Belle
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', '33333333-3333-3333-3333-000000000003'), -- ธรรมชาติ/ริมทะเล
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', '22222222-2222-2222-2222-000000000007'), -- แสงเย็น
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', '11111111-1111-1111-1111-000000000003'), -- แฟน
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', '22222222-2222-2222-2222-000000000004'), -- ซีเนมาติก
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', '22222222-2222-2222-2222-000000000008')  -- สนุกสนาน
on conflict do nothing;

-- 4. Packages
insert into public.packages (photographer_id, name, description, duration_hours, edited_photos_count, price_thb) values
  -- P1 Packages
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'Quick Snap คาเฟ่ 1 ชม.', 'เหมาะสำหรับถ่ายเล่นเช็คอิน คุมโทนไอจี ได้ไฟล์ปรับสีครบทุกรูป', 1.0, 15, 990),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'รับปริญญานอกรอบ 2 ชม.', 'พาถ่ายทั่วมหาลัย แคนดิดเป็นธรรมชาติ แสงเย็นสวยๆ', 2.0, 30, 1800),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'รับปริญญาครึ่งวัน (4 ชม.)', 'ไม่จำกัดจำนวนภาพ ส่งไฟล์ไวภายใน 48 ชม.', 4.0, 60, 2900),

  -- P2 Packages
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', 'Street Portrait สยาม 1.5 ชม.', 'ฟิล์มสตรีท แฟชั่น มีทั้งกลางวันและเปิดแฟลชกลางคืน', 1.5, 25, 1500),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000002', 'Night Lights Cinematic 2.5 ชม.', 'ถ่ายแสงไฟสยาม สามย่าน ฟีลหว่อง ได้โทนฟิล์มฟูจิแท้', 2.5, 40, 2500),

  -- P3 Packages
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', 'Cafe Sweet Pastel 1.5 ชม.', 'ถ่ายคาเฟ่ ผิวเนียนผ่อง สีพาสเทลเกาหลีละมุน', 1.5, 20, 1800),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000003', 'Graduation Solo Pastel 3 ชม.', 'รับปริญญาเดี่ยวนอกรอบ ม.เกษตร หรือ จุฬาฯ รีทัชหน้าเนียนใส', 3.0, 50, 3200),

  -- P4 Packages
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', 'เดินเล่นถ่ายสตรีท พระนคร 1 ชม.', 'แนวฟิล์มดิบๆ สตรีท แคนดิด อบอุ่น', 1.0, 20, 990),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000004', 'City Walk ตลาดน้อย เยาวราช 2.5 ชม.', 'ตะลุยถ่ายตรอกซอกซอย แสงเย็นและไฟนีออน', 2.5, 40, 1990),

  -- P5 Packages
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', 'Sunset Romance ริมทะเล 2 ชม.', 'บางแสน หรือหาดลับ แสงเย็นโรแมนติก พร้อมพรอพดอกไม้', 2.0, 35, 2200),
  ('aaaaaaaa-aaaa-aaaa-aaaa-000000000005', 'Nature & Sea Half-Day 4 ชม.', 'เต็มอิ่มกับวิวทะเลและธรรมชาติ คอนเฟิร์มรูปปังทุกช็อต', 4.0, 70, 3900);

-- 5. Portfolio Items & Tag Links
insert into public.portfolio_items (id, photographer_id, image_url, caption) values
  ('44444444-4444-4444-4444-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80', 'รับปริญญา มช. อ่างแก้ว แสงบ่ายอบอุ่น'),
  ('44444444-4444-4444-4444-000000000002', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80', 'ชิลคาเฟ่นิมมาน ถ่ายด้วย iPhone 15 Pro โทนคลีน'),
  ('44444444-4444-4444-4444-000000000003', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&q=80', 'แคนดิดกับแก๊งเพื่อน ยิ้มธรรมชาติ'),

  ('44444444-4444-4444-4444-000000000004', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80', 'แสงไฟนีออนสยามสแควร์ ซีเนมาติกไวบ์'),
  ('44444444-4444-4444-4444-000000000005', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&auto=format&fit=crop&q=80', 'สตรีทแฟชั่น สามย่านมิตรทาวน์'),
  ('44444444-4444-4444-4444-000000000006', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&auto=format&fit=crop&q=80', 'ฟิล์มสไตล์ โบเก้สวยๆ'),

  ('44444444-4444-4444-4444-000000000007', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80', 'โทนพาสเทลหวาน คาเฟ่อารีย์'),
  ('44444444-4444-4444-4444-000000000008', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80', 'โพรไฟล์ละมุน สกินโทนออร่า'),
  ('44444444-4444-4444-4444-000000000009', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80', 'คู่รักสไตล์เกาหลี อบอุ่นฟินๆ'),

  ('44444444-4444-4444-4444-000000000010', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80', 'ตลาดน้อย วินเทจฟิล์ม'),
  ('44444444-4444-4444-4444-000000000011', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', 'https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=800&auto=format&fit=crop&q=80', 'เยาวราชยามค่ำคืน สตรีทคลาสสิก'),
  ('44444444-4444-4444-4444-000000000012', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80', 'รับปริญญานอกรอบ พระนคร'),

  ('44444444-4444-4444-4444-000000000013', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80', 'ทะเลบางแสน ซันเซ็ตสีทอง'),
  ('44444444-4444-4444-4444-000000000014', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80', 'คู่รักเดินเล่นหาดทรายยามเย็น'),
  ('44444444-4444-4444-4444-000000000015', 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', 'https://images.unsplash.com/photo-1472653431158-6364773b2a56?w=800&auto=format&fit=crop&q=80', 'แสงเย็น ซีเนมาติก')
on conflict (id) do nothing;

-- 6. Mock Completed Booking & Review for Testing
insert into public.bookings (id, customer_id, photographer_id, package_id, booking_date, booking_time, location, notes, status)
values (
  'bbbbbbbb-bbbb-bbbb-bbbb-000000000001',
  'cccccccc-cccc-cccc-cccc-000000000001',
  'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
  (select id from public.packages where photographer_id = 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001' limit 1),
  '2026-11-10',
  '16:00:00',
  'อ่างแก้ว มหาวิทยาลัยเชียงใหม่',
  'ถ่ายรูปเล่นกับแฟนครับ อยากได้ฟีลเผลอๆ แสงเย็นส้มๆ',
  'completed'
) on conflict (id) do nothing;

insert into public.reviews (booking_id, customer_id, photographer_id, rating, comment, style_match, reply_text, replied_at)
values (
  'bbbbbbbb-bbbb-bbbb-bbbb-000000000001',
  'cccccccc-cccc-cccc-cccc-000000000001',
  'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
  5,
  'ช่างภาพใจดีมากครับ ถ่ายรูปสวยเป๊ะตามที่คุยไว้เลย แนะนำท่าโพสท์เก่งมาก ได้รูปไวเว่อร์ แนะนำเลยครับ!',
  true,
  'ขอบคุณมากๆ ครับ ยินดีที่ได้ร่วมงานกันครับ มีโอกาสแวะมาเชียงใหม่ทักมาได้เสมอนะครับ 😊',
  now()
) on conflict do nothing;
