import { Tag } from '@/types/database.types';

export const TAG_CATEGORIES = {
  MOMENT: {
    key: 'moment' as const,
    label: 'โอกาส / จังหวะ',
    description: 'ต้องการถ่ายในโอกาสไหน',
  },
  VIBE: {
    key: 'vibe' as const,
    label: 'มู้ด & โทน',
    description: 'สไตล์ภาพที่อยากได้',
  },
  SCENE: {
    key: 'scene' as const,
    label: 'สถานที่ / ซีน',
    description: 'บรรยากาศสถานที่ถ่ายทำ',
  },
};

export const DEFAULT_TAGS: Tag[] = [
  // Moments
  { id: '11111111-1111-1111-1111-000000000001', category: 'moment', name: 'graduation', label_th: 'รับปริญญา' },
  { id: '11111111-1111-1111-1111-000000000002', category: 'moment', name: 'profile', label_th: 'โพรไฟล์ / พอร์ต' },
  { id: '11111111-1111-1111-1111-000000000003', category: 'moment', name: 'couple', label_th: 'คู่รัก / แฟน' },
  { id: '11111111-1111-1111-1111-000000000004', category: 'moment', name: 'friends', label_th: 'แก๊งเพื่อน' },
  { id: '11111111-1111-1111-1111-000000000005', category: 'moment', name: 'concert', label_th: 'คอนเสิร์ต / เฟส' },
  { id: '11111111-1111-1111-1111-000000000006', category: 'moment', name: 'cafe', label_th: 'คาเฟ่ฮ็อปปิ้ง' },
  { id: '11111111-1111-1111-1111-000000000007', category: 'moment', name: 'product', label_th: 'สินค้า / รีวิว' },

  // Vibes
  { id: '22222222-2222-2222-2222-000000000001', category: 'vibe', name: 'film', label_th: 'โทนฟิล์ม' },
  { id: '22222222-2222-2222-2222-000000000002', category: 'vibe', name: 'pastel', label_th: 'พาสเทล / คลีน' },
  { id: '22222222-2222-2222-2222-000000000003', category: 'vibe', name: 'candid', label_th: 'แคนดิด เผลอๆ' },
  { id: '22222222-2222-2222-2222-000000000004', category: 'vibe', name: 'cinematic', label_th: 'ซีเนมาติก' },
  { id: '22222222-2222-2222-2222-000000000005', category: 'vibe', name: 'street', label_th: 'สตรีท แฟชั่น' },
  { id: '22222222-2222-2222-2222-000000000006', category: 'vibe', name: 'night_lights', label_th: 'แสงไฟกลางคืน' },
  { id: '22222222-2222-2222-2222-000000000007', category: 'vibe', name: 'golden_hour', label_th: 'แสงเย็น ซันเซ็ต' },
  { id: '22222222-2222-2222-2222-000000000008', category: 'vibe', name: 'fun', label_th: 'สดใส สนุกสนาน' },

  // Scenes
  { id: '33333333-3333-3333-3333-000000000001', category: 'scene', name: 'university', label_th: 'มหาวิทยาลัย' },
  { id: '33333333-3333-3333-3333-000000000002', category: 'scene', name: 'cafe', label_th: 'คาเฟ่' },
  { id: '33333333-3333-3333-3333-000000000003', category: 'scene', name: 'nature', label_th: 'ริมทะเล / ธรรมชาติ' },
  { id: '33333333-3333-3333-3333-000000000004', category: 'scene', name: 'old_town', label_th: 'เมืองเก่า / ตลาด' },
  { id: '33333333-3333-3333-3333-000000000005', category: 'scene', name: 'studio', label_th: 'สตูดิโอ' },
  { id: '33333333-3333-3333-3333-000000000006', category: 'scene', name: 'city', label_th: 'สยาม / ใจกลางเมือง' },
];

export const POPULAR_AREAS = [
  'รอบตัว (ทั้งหมด)',
  'ม.ขอนแก่น (กังสดาล / หลังมอ / คาเฟ่รอบ มข.)',
  'ม.มหาสารคาม (มมส. ใหม่ / ขามเรียง / ท่าขอนยาง)',
  'ม.อุบลราชธานี (มอดินแดง / วารินชำราบ)',
  'ม.เทคโนโลยีสุรนารี (มทส. โคราช / ประโดก)',
  'ม.ราชภัฏอุดรธานี / หนองประจักษ์',
  'ม.นครพนม / ริมโขง',
];
