'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  CheckCircle,
  Clock,
  ShieldCheck,
  Calendar,
  MapPin,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '@/lib/auth-context';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.id as string;
  const { bookings, confirmDelivery, getSignedDownloadUrls } = useAuth();

  const [downloadUrls, setDownloadUrls] = useState<string[]>([]);
  const [isConfirming, setIsConfirming] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) {
    return <div className="p-8 text-center text-xs text-slate-500">ไม่พบการจอง</div>;
  }

  const photographer =
    MOCK_PHOTOGRAPHERS.find((p) => p.id === booking.photographer_id) || MOCK_PHOTOGRAPHERS[0];

  const handleConfirmReceive = async () => {
    if (confirm('ยืนยันรับรูปภาพเรียบร้อยแล้วใช่หรือไม่? ระบบจะเปลี่ยนสถานะเป็นเสร็จสิ้น และปลดล็อกไฟล์ต้นฉบับความละเอียดสูง')) {
      setIsConfirming(true);
      confirmDelivery(bookingId);
      const urls = await getSignedDownloadUrls(bookingId);
      setDownloadUrls(urls);
      setIsConfirming(false);
      confetti({ particleCount: 90, spread: 70 });
    }
  };

  const handleDownloadOriginals = async () => {
    const urls = await getSignedDownloadUrls(bookingId);
    setDownloadUrls(urls);
    alert('ระบบสร้าง Signed URLs สำหรับดาวน์โหลดรูปต้นฉบับเรียบร้อยแล้ว (มีอายุใช้งาน 60 นาที)');
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 max-w-md mx-auto bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="font-bold text-sm text-slate-800">รายละเอียดงาน & รูปภาพ</span>
        <div className="w-8" />
      </div>

      <div className="p-4 space-y-4">
        {/* Photographer Card */}
        <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex items-center gap-3">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-slate-100 shrink-0">
            <Image
              src={photographer.profile?.avatar_url || ''}
              alt="photographer"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-sm text-slate-900 truncate">
              {photographer.profile?.full_name}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{booking.location}</p>
            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1">
              <span>{booking.booking_date}</span>
              <span>•</span>
              <span>{booking.booking_time} น.</span>
            </div>
          </div>
        </div>

        {/* Photo Delivery Section */}
        {booking.delivery_photos_preview && booking.delivery_photos_preview.length > 0 ? (
          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900">รูปภาพตัวอย่างที่ช่างภาพส่งมอบ</h3>
                <p className="text-[11px] text-slate-400">
                  {booking.status === 'completed'
                    ? 'ยืนยันรับงานแล้ว สามารถดาวน์โหลดต้นฉบับได้ทันที'
                    : 'ตรวจสอบความถูกต้องก่อนกดยืนยันรับรูป'}
                </p>
              </div>
              <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-xl">
                {booking.delivery_photos_preview.length} รูป
              </span>
            </div>

            {/* Preview Grid with Watermark indicator */}
            <div className="grid grid-cols-2 gap-2">
              {booking.delivery_photos_preview.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedPhoto(img)}
                  className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer group"
                >
                  <Image src={img} alt="delivery preview" fill className="object-cover" />
                  {booking.status !== 'completed' && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="text-xs text-white/90 font-black tracking-widest uppercase">
                        PREVIEW
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Action buttons based on status */}
            {booking.status !== 'completed' ? (
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleConfirmReceive}
                  disabled={isConfirming}
                  className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 active:scale-98 transition-all"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{isConfirming ? 'กำลังบันทึก...' : 'ตรวจสอบรูปแล้ว • ยืนยันรับงาน'}</span>
                </button>
                <p className="text-[10px] text-center text-slate-400">
                  หลังจากกดยืนยัน ระบบจะปลดล็อกลิงก์ดาวน์โหลดรูปภาพความละเอียดสูงต้นฉบับ (Private Bucket)
                </p>
              </div>
            ) : (
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleDownloadOriginals}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>ดาวน์โหลดไฟล์ต้นฉบับความละเอียดสูง (Signed URL)</span>
                </button>

                {downloadUrls.length > 0 && (
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-1.5">
                    <span className="font-bold text-slate-700 block">ลิงก์ดาวน์โหลดความปลอดภัยสูง:</span>
                    {downloadUrls.map((url, idx) => (
                      <a
                        key={idx}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-rose-600 hover:underline truncate text-[11px]"
                      >
                        📥 ดาวน์โหลดไฟล์ภาพที่ #{idx + 1}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-6 border border-slate-100 text-center space-y-2 text-slate-500">
            <Clock className="w-8 h-8 text-amber-500 mx-auto" />
            <h3 className="font-bold text-sm text-slate-800">ช่างภาพกำลังดำเนินการแต่งรูป</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              เมื่อช่างภาพอัปโหลดรูปภาพตัวอย่างแล้ว คุณจะได้รับการแจ้งเตือนและสามารถเข้ามาตรวจสอบได้ที่นี่
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <div className="relative max-w-sm w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <Image src={selectedPhoto} alt="fullscreen preview" fill className="object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
