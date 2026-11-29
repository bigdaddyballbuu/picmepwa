import { PhotographerProfile, Tag } from '@/types/database.types';

export interface MockPhotoPickerItem {
  id: string;
  url: string;
  tagIds: string[];
  title: string;
}

export const MOCK_PHOTO_PICKER_ITEMS: MockPhotoPickerItem[] = [
  {
    id: 'photo-1',
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&auto=format&fit=crop&q=80',
    title: 'รับปริญญานอกรอบ แดดบ่ายฟีลฟิล์ม',
    tagIds: ['11111111-1111-1111-1111-000000000001', '22222222-2222-2222-2222-000000000001', '33333333-3333-3333-3333-000000000001'],
  },
  {
    id: 'photo-2',
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&auto=format&fit=crop&q=80',
    title: 'คาเฟ่คลีน มินิมอล ชิลๆ',
    tagIds: ['11111111-1111-1111-1111-000000000006', '22222222-2222-2222-2222-000000000002', '33333333-3333-3333-3333-000000000002'],
  },
  {
    id: 'photo-3',
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=700&auto=format&fit=crop&q=80',
    title: 'แสงไฟนีออนสตรีท ซีเนมาติก',
    tagIds: ['22222222-2222-2222-2222-000000000005', '22222222-2222-2222-2222-000000000006', '33333333-3333-3333-3333-000000000006'],
  },
  {
    id: 'photo-4',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=700&auto=format&fit=crop&q=80',
    title: 'พาสเทลเกาหลี ผิวออร่า คาเฟ่หวาน',
    tagIds: ['11111111-1111-1111-1111-000000000002', '22222222-2222-2222-2222-000000000002', '33333333-3333-3333-3333-000000000002'],
  },
  {
    id: 'photo-5',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&auto=format&fit=crop&q=80',
    title: 'ทะเลซันเซ็ต แสงสีส้มทองอบอุ่น',
    tagIds: ['22222222-2222-2222-2222-000000000007', '33333333-3333-3333-3333-000000000003', '11111111-1111-1111-1111-000000000003'],
  },
  {
    id: 'photo-6',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=700&auto=format&fit=crop&q=80',
    title: 'เยาวราช ตลาดน้อย ฟิล์มวินเทจ',
    tagIds: ['22222222-2222-2222-2222-000000000001', '33333333-3333-3333-3333-000000000004', '22222222-2222-2222-2222-000000000005'],
  },
  {
    id: 'photo-7',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&auto=format&fit=crop&q=80',
    title: 'แก๊งเพื่อนสนิท หัวเราะสดใส สนุกสนาน',
    tagIds: ['11111111-1111-1111-1111-000000000004', '22222222-2222-2222-2222-000000000008', '22222222-2222-2222-2222-000000000003'],
  },
  {
    id: 'photo-8',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=700&auto=format&fit=crop&q=80',
    title: 'คู่รักหวานๆ สตูดิโอ / คาเฟ่',
    tagIds: ['11111111-1111-1111-1111-000000000003', '22222222-2222-2222-2222-000000000002', '33333333-3333-3333-3333-000000000005'],
  },
];

export const MOCK_PHOTOGRAPHERS: PhotographerProfile[] = [
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
    bio: 'ถ่ายด้วย iPhone 15 Pro Max โทนคลีนๆ ฟีลมินิมอล คุมโทนไอจี เน้นแคนดิดไม่เกร็ง สอนโพสท์ท่าตลอดการถ่ายครับ สะดวก รวดเร็ว เรียกได้ทันที!',
    equipment: '📱 iPhone 15 Pro Max',
    area: 'ม.ขอนแก่น (กังสดาล / หลังมอ / คาเฟ่รอบ มข.)',
    rating_avg: 4.95,
    reviews_count: 24,
    is_verified: true,
    approval_status: 'approved',
    profile: {
      id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
      role: 'photographer',
      full_name: 'น้องโฟกัส มข. (Focus KKU)',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    },
    tags: [
      { id: '11111111-1111-1111-1111-000000000001', category: 'moment', name: 'graduation', label_th: 'รับปริญญา' },
      { id: '22222222-2222-2222-2222-000000000001', category: 'vibe', name: 'film', label_th: 'โทนฟิล์ม' },
      { id: '22222222-2222-2222-2222-000000000003', category: 'vibe', name: 'candid', label_th: 'แคนดิด เผลอๆ' },
      { id: '33333333-3333-3333-3333-000000000001', category: 'scene', name: 'university', label_th: 'มหาวิทยาลัย' },
      { id: '33333333-3333-3333-3333-000000000002', category: 'scene', name: 'cafe', label_th: 'คาเฟ่' },
    ],
    packages: [
      { id: 'p1-1', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', name: 'ควิกสแน็ป 15 นาที (ชิลคาเฟ่)', description: 'ถ่ายเล่นเช็คอิน คุมโทนไอจี แต่งโทนสวยส่งไวใน 15 นาที', duration_hours: 0.25, edited_photos_count: 10, price_thb: 59 },
      { id: 'p1-2', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', name: 'เซ็ตยอดฮิต 30 นาที (เดินเล่นชิลๆ)', description: 'แพ็กเกจยอดนิยม ถ่ายเพลินรอบคาเฟ่หรือรอบมหาลัย ได้รูปสวยจุใจ', duration_hours: 0.5, edited_photos_count: 25, price_thb: 99 },
      { id: 'p1-3', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', name: 'เต็มอิ่ม 60 นาที (พอร์ต & รับปริญญา)', description: 'ถ่ายได้ทุกมุม ไม่จำกัดช็อต พร้อมแต่งสีผิวออร่าครบเซ็ต', duration_hours: 1.0, edited_photos_count: 50, price_thb: 179 },
    ],
    portfolio: [
      { id: 'port-1', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', image_url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80', caption: 'รับปริญญานอกรอบ บ่ายแสงอุ่นๆ' },
      { id: 'port-2', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', image_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80', caption: 'ชิลคาเฟ่กังสดาล ถ่ายด้วย iPhone 15 Pro โทนคลีน' },
      { id: 'port-3', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', image_url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&q=80', caption: 'แคนดิดกับแก๊งเพื่อน ยิ้มธรรมชาติ' },
    ],
  },
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002',
    bio: 'ฟิล์มสตรีท ซีเนมาติก ขามเรียง-ท่าขอนยาง มมส. ถ่ายสนุก เป็นกันเอง ได้ฟีลหว่องกาไวและภาพแนวเกาหลี เรียกได้ทันทีไม่ต้องรอ',
    equipment: '📷 Fujifilm X-T4 + 35mm f/1.4',
    area: 'ม.มหาสารคาม (มมส. ใหม่ / ขามเรียง / ท่าขอนยาง)',
    rating_avg: 4.90,
    reviews_count: 18,
    is_verified: true,
    approval_status: 'approved',
    profile: {
      id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002',
      role: 'photographer',
      full_name: 'โอ๊ต สแน็ป มมส. (Oat MSU)',
      avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    },
    tags: [
      { id: '22222222-2222-2222-2222-000000000005', category: 'vibe', name: 'street', label_th: 'สตรีท แฟชั่น' },
      { id: '22222222-2222-2222-2222-000000000006', category: 'vibe', name: 'night_lights', label_th: 'แสงไฟกลางคืน' },
      { id: '22222222-2222-2222-2222-000000000004', category: 'vibe', name: 'cinematic', label_th: 'ซีเนมาติก' },
      { id: '33333333-3333-3333-3333-000000000006', category: 'scene', name: 'city', label_th: 'สยาม / ใจกลางเมือง' },
      { id: '11111111-1111-1111-1111-000000000004', category: 'moment', name: 'friends', label_th: 'แก๊งเพื่อน' },
    ],
    packages: [
      { id: 'p2-1', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', name: 'สแน็ปสตรีท 15 นาที', description: 'เปิดแฟลชหรือสตรีทลุคเท่ๆ ได้รูปอัปไอจีทันที', duration_hours: 0.25, edited_photos_count: 12, price_thb: 59 },
      { id: 'p2-2', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', name: 'Street Walk 30 นาที', description: 'เดินคาเฟ่รอบขามเรียง แคนดิดฟิล์มสไตล์', duration_hours: 0.5, edited_photos_count: 30, price_thb: 99 },
      { id: 'p2-3', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', name: 'Cinematic Night 60 นาที', description: 'แสงไฟกลางคืน โทนฟิล์มฟูจิแท้สุดคูล', duration_hours: 1.0, edited_photos_count: 60, price_thb: 179 },
    ],
    portfolio: [
      { id: 'port-4', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80', caption: 'แสงไฟนีออนสตรีท ซีเนมาติกไวบ์' },
      { id: 'port-5', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', image_url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&auto=format&fit=crop&q=80', caption: 'สตรีทแฟชั่น มหาสารคาม' },
      { id: 'port-6', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002', image_url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&auto=format&fit=crop&q=80', caption: 'ฟิล์มสไตล์ โบเก้สวยๆ' },
    ],
  },
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003',
    bio: 'เน้นโทนหวานพาสเทล ละมุนตา ผิวสว่างออร่า สำหรับสาวๆ ที่ชอบถ่ายคาเฟ่รอบ มทส. และรับปริญญา ถ่ายง่าย เป็นกันเอง',
    equipment: '📷 Sony A7C + 50mm f/1.4 GM',
    area: 'ม.เทคโนโลยีสุรนารี (มทส. โคราช / ประโดก)',
    rating_avg: 5.00,
    reviews_count: 31,
    is_verified: true,
    approval_status: 'approved',
    profile: {
      id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003',
      role: 'photographer',
      full_name: 'มินท์ พาสเทล มทส. (Mint Korat)',
      avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    },
    tags: [
      { id: '22222222-2222-2222-2222-000000000002', category: 'vibe', name: 'pastel', label_th: 'พาสเทล / คลีน' },
      { id: '11111111-1111-1111-1111-000000000002', category: 'moment', name: 'profile', label_th: 'โพรไฟล์ / พอร์ต' },
      { id: '11111111-1111-1111-1111-000000000003', category: 'moment', name: 'couple', label_th: 'คู่รัก / แฟน' },
      { id: '33333333-3333-3333-3333-000000000002', category: 'scene', name: 'cafe', label_th: 'คาเฟ่' },
      { id: '33333333-3333-3333-3333-000000000005', category: 'scene', name: 'studio', label_th: 'สตูดิโอ' },
    ],
    packages: [
      { id: 'p3-1', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', name: 'คาเฟ่สแน็ป 15 นาที', description: 'ถ่ายมุมกาแฟ ขนม ปรับผิวเนียนผ่อง', duration_hours: 0.25, edited_photos_count: 10, price_thb: 59 },
      { id: 'p3-2', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', name: 'Sweet Pastel 30 นาที', description: 'พาถ่ายทั่วคาเฟ่หรือรอบมหาลัย สีพาสเทลเกาหลี', duration_hours: 0.5, edited_photos_count: 25, price_thb: 99 },
      { id: 'p3-3', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', name: 'Graduation Solo 60 นาที', description: 'รับปริญญาเดี่ยวนอกรอบ รีทัชหน้าเนียนใส โทนละมุน', duration_hours: 1.0, edited_photos_count: 55, price_thb: 179 },
    ],
    portfolio: [
      { id: 'port-7', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', image_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80', caption: 'โทนพาสเทลหวาน คาเฟ่โคราช' },
      { id: 'port-8', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80', caption: 'โพรไฟล์ละมุน สกินโทนออร่า' },
      { id: 'port-9', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000003', image_url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80', caption: 'คู่รักสไตล์เกาหลี อบอุ่นฟินๆ' },
    ],
  },
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004',
    bio: 'สายฟิล์มแนวสตรีท ม.อุบลฯ วารินชำราบ ถ่ายฟีลเพื่อนไปเที่ยวด้วยกัน รูปแคนดิดธรรมชาติ 100%',
    equipment: '📷 Ricoh GR IIIx + iPhone 14 Pro',
    area: 'ม.อุบลราชธานี (มอดินแดง / วารินชำราบ)',
    rating_avg: 4.88,
    reviews_count: 15,
    is_verified: true,
    approval_status: 'approved',
    profile: {
      id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004',
      role: 'photographer',
      full_name: 'นนท์ ฟิล์มเดย์ ม.อุบลฯ (Non UBU)',
      avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    },
    tags: [
      { id: '22222222-2222-2222-2222-000000000001', category: 'vibe', name: 'film', label_th: 'โทนฟิล์ม' },
      { id: '33333333-3333-3333-3333-000000000004', category: 'scene', name: 'old_town', label_th: 'เมืองเก่า / ตลาด' },
      { id: '22222222-2222-2222-2222-000000000003', category: 'vibe', name: 'candid', label_th: 'แคนดิด เผลอๆ' },
      { id: '11111111-1111-1111-1111-000000000001', category: 'moment', name: 'graduation', label_th: 'รับปริญญา' },
      { id: '22222222-2222-2222-2222-000000000007', category: 'vibe', name: 'golden_hour', label_th: 'แสงเย็น ซันเซ็ต' },
    ],
    packages: [
      { id: 'p4-1', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', name: 'เดินสตรีทคาเฟ่ 15 นาที', description: 'แนวฟิล์มดิบๆ สตรีท แคนดิด อบอุ่น', duration_hours: 0.25, edited_photos_count: 10, price_thb: 59 },
      { id: 'p4-2', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', name: 'Campus Walk 30 นาที', description: 'ตะลุยถ่ายรอบมอ แสงเย็นและสตรีทคลาสสิก', duration_hours: 0.5, edited_photos_count: 25, price_thb: 99 },
      { id: 'p4-3', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', name: 'วารินฟิล์มเดย์ 60 นาที', description: 'คาเฟ่และเมืองเก่าอุบล บรรยากาศอบอุ่นเต็มอิ่ม', duration_hours: 1.0, edited_photos_count: 50, price_thb: 179 },
    ],
    portfolio: [
      { id: 'port-10', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', image_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80', caption: 'มุมวินเทจฟิล์ม' },
      { id: 'port-11', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', image_url: 'https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=800&auto=format&fit=crop&q=80', caption: 'สตรีทคลาสสิก' },
      { id: 'port-12', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000004', image_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80', caption: 'รับปริญญานอกรอบ' },
    ],
  },
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005',
    bio: 'เชี่ยวชาญแสงเย็น ริมหนองประจักษ์ และคาเฟ่อุดร ซันเซ็ต อบอุ่นโรแมนติก รูปสวยไม่ต้องลุ้น พกพรอพแถมให้ฟรีค่ะ สะดวกเรียกได้ตลอด',
    equipment: '📷 Canon EOS R6 + 85mm f/1.4',
    area: 'ม.ราชภัฏอุดรธานี / หนองประจักษ์',
    rating_avg: 4.92,
    reviews_count: 27,
    is_verified: true,
    approval_status: 'approved',
    profile: {
      id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005',
      role: 'photographer',
      full_name: 'เบลล์ ซันเซ็ท อุดร (Belle Udon)',
      avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    },
    tags: [
      { id: '33333333-3333-3333-3333-000000000003', category: 'scene', name: 'nature', label_th: 'ริมทะเล / ธรรมชาติ' },
      { id: '22222222-2222-2222-2222-000000000007', category: 'vibe', name: 'golden_hour', label_th: 'แสงเย็น ซันเซ็ต' },
      { id: '11111111-1111-1111-1111-000000000003', category: 'moment', name: 'couple', label_th: 'คู่รัก / แฟน' },
      { id: '22222222-2222-2222-2222-000000000004', category: 'vibe', name: 'cinematic', label_th: 'ซีเนมาติก' },
      { id: '22222222-2222-2222-2222-000000000008', category: 'vibe', name: 'fun', label_th: 'สดใส สนุกสนาน' },
    ],
    packages: [
      { id: 'p5-1', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', name: 'Sunset Quick 15 นาที', description: 'แสงเย็นริมน้ำ ถ่ายไว คอนเฟิร์มรูปปัง', duration_hours: 0.25, edited_photos_count: 12, price_thb: 59 },
      { id: 'p5-2', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', name: 'Sunset Romance 30 นาที', description: 'ริมหนองประจักษ์ แสงส้มทองพร้อมพรอพดอกไม้', duration_hours: 0.5, edited_photos_count: 28, price_thb: 99 },
      { id: 'p5-3', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', name: 'Nature Magic 60 นาที', description: 'เดินเก็บภาพวิวธรรมชาติเต็มอิ่ม แคนดิดฟินๆ', duration_hours: 1.0, edited_photos_count: 55, price_thb: 179 },
    ],
    portfolio: [
      { id: 'port-13', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80', caption: 'วิวซันเซ็ตสีทอง ริมน้ำ' },
      { id: 'port-14', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', image_url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80', caption: 'คู่รักเดินเล่นยามเย็น' },
      { id: 'port-15', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000005', image_url: 'https://images.unsplash.com/photo-1472653431158-6364773b2a56?w=800&auto=format&fit=crop&q=80', caption: 'แสงเย็น ซีเนมาติก' },
    ],
  },
];
