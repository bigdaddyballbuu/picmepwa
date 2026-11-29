'use client';

import React, { useState, Suspense } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, MapPin, UploadCloud, Check, Shield, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';
import { Booking } from '@/types/database.types';

function BookingFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, addBooking, isSlotAvailable } = useAuth();

  const photographerId = searchParams.get('photographerId') || MOCK_PHOTOGRAPHERS[0].id;
  const packageId = searchParams.get('packageId');

  const photographer = MOCK_PHOTOGRAPHERS.find((p) => p.id === photographerId) || MOCK_PHOTOGRAPHERS[0];
  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    packageId || photographer.packages?.[0]?.id || ''
  );

  const selectedPackage =
    photographer.packages?.find((pkg) => pkg.id === selectedPkgId) ||
    photographer.packages?.[0];

  const [date, setDate] = useState('2026-12-06');
  const [time, setTime] = useState('15:30');
  const [location, setLocation] = useState(photographer.area);
  const [notes, setNotes] = useState('');
  const [refImages, setRefImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&auto=format&fit=crop&q=80',
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [conflictError, setConflictError] = useState<string | null>(null);

  const handleAddSampleRef = () => {
    if (refImages.length >= 3) return;
    setRefImages([
      ...refImages,
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConflictError(null);

    if (!user) {
      alert('กรุณาเข้าสู่ระบบก่อนทำการจอง');
      return;
    }

    // Server-side & trigger check emulation
    const check = isSlotAvailable(photographer.id, date, time);
    if (!check.available) {
      setConflictError(check.reason || 'ช่วงเวลานี้ไม่สามารถจองได้');
      return;
    }

    setIsSubmitting(true);

    const newBooking: Booking = {
      id: 'book-' + Date.now(),
      customer_id: user.id,
      photographer_id: photographer.id,
      package_id: selectedPkgId,
      booking_date: date,
      booking_time: time,
      location,
      notes,
      reference_images: refImages,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setTimeout(() => {
      const res = addBooking(newBooking);
      setIsSubmitting(false);
      if (!res.success) {
        setConflictError(res.error || 'เกิดข้อผิดพลาดในการจอง');
      } else {
        setIsSuccess(true);
        confetti({
          particleCount: 70,
          spread: 60,
        });
      }
    }, 400);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
          <Check className="w-8 h-8 stroke-[3]" />
        </div>
        <h2 className="text-xl font-black text-slate-900">ส่งคำขอจองสำเร็จแล้ว!</h2>
        <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
          คำขอของคุณถูกส่งไปยัง <strong>{photographer.profile?.full_name}</strong> แล้ว
          ช่างภาพจะตรวจสอบคิวและตอบรับผ่านกล่องข้อความ
        </p>

        <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100 text-left text-xs space-y-2 mt-2">
          <div className="flex justify-between">
            <span className="text-slate-400">แพ็กเกจ</span>
            <span className="font-bold text-slate-700">{selectedPackage?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">วัน & เวลา</span>
            <span className="font-bold text-slate-700">{date} เวลา {time} น.</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">สถานที่</span>
            <span className="font-bold text-slate-700">{location}</span>
          </div>
          <div className="flex justify-between border-t border-slate-200/60 pt-2">
            <span className="text-slate-400">ยอดรวม</span>
            <span className="font-extrabold text-rose-600 text-sm">
              ฿{selectedPackage?.price_thb.toLocaleString()}
            </span>
          </div>
        </div>

        <button
          onClick={() => router.push('/bookings')}
          className="w-full py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl shadow-md active:scale-98 transition-all"
        >
          ดูรายการจองของฉัน
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pb-28">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="font-bold text-sm text-slate-800">ส่งคำขอจองคิว</span>
        <div className="w-8" />
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Photographer Summary Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-white">
            <Image
              src={photographer.profile?.avatar_url || ''}
              alt={photographer.profile?.full_name || ''}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm text-slate-900 truncate">
              {photographer.profile?.full_name}
            </h3>
            <p className="text-[11px] text-slate-500 truncate">{photographer.equipment} • {photographer.area}</p>
          </div>
        </div>

        {/* Double booking / Conflict Error Alert */}
        {conflictError && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3 flex items-start gap-2 text-rose-800 text-xs font-semibold">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p>{conflictError}</p>
              <span className="text-[10px] text-rose-600 font-normal">
                (การป้องกันการจองซ้อนระดับ Server & DB Constraint)
              </span>
            </div>
          </div>
        )}

        {/* 1. Select Package */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            1. เลือกแพ็กเกจ
          </label>
          <div className="space-y-2">
            {photographer.packages?.map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => setSelectedPkgId(pkg.id)}
                className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  selectedPkgId === pkg.id
                    ? 'border-rose-500 bg-rose-50/40 ring-2 ring-rose-200'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <h4 className="font-bold text-xs text-slate-900">{pkg.name}</h4>
                  <p className="text-[11px] text-slate-500">
                    {pkg.duration_hours} ชม. • แต่งรูป {pkg.edited_photos_count} ภาพ
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-black text-rose-600 text-sm">
                    ฿{pkg.price_thb.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Date and Time */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            2. วันและเวลาที่ต้องการถ่าย
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="date"
                required
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setConflictError(null);
                }}
                className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>
            <div className="relative">
              <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="time"
                required
                value={time}
                onChange={(e) => {
                  setTime(e.target.value);
                  setConflictError(null);
                }}
                className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>
          </div>
        </div>

        {/* 3. Location */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            3. สถานที่นัดถ่ายทำ
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="เช่น อ่างแก้ว ม.เชียงใหม่, คาเฟ่อารีย์ ซอย 4"
              className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>
        </div>

        {/* 4. Notes & Brief */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            4. บรีฟสไตล์ภาพ / รายละเอียดเพิ่มเติม
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="เช่น อยากได้โทนฟิล์มส้มๆ ถ่ายกับเพื่อน 2 คน ขอเน้นเผลอๆ แคนดิด ไม่เกร็ง..."
            className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>

        {/* 5. Reference Images */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700">
              5. รูปภาพเรฟเฟอเรนซ์ (Reference)
            </label>
            <span className="text-[11px] text-slate-400">{refImages.length}/3 รูป</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {refImages.map((img, idx) => (
              <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200">
                <Image src={img} alt="reference" fill className="object-cover" />
              </div>
            ))}
            {refImages.length < 3 && (
              <button
                type="button"
                onClick={handleAddSampleRef}
                className="aspect-square rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:text-rose-500 hover:border-rose-300 transition-colors bg-slate-50"
              >
                <UploadCloud className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-bold">+ เพิ่มรูปเรฟ</span>
              </button>
            )}
          </div>
        </div>

        {/* Privacy & Safety Note */}
        <div className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-3 flex items-start gap-2 text-amber-900 text-xs leading-relaxed">
          <Shield className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>ความปลอดภัย:</strong> PicMe จะไม่เปิดเผยช่องทางติดต่อส่วนตัว การสื่อสารทั้งหมดสามารถทำผ่านห้องแชทของระบบได้ทันทีเมื่อช่างภาพตอบรับคิว
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 active:scale-98 text-white font-bold text-sm rounded-2xl shadow-lg transition-all"
        >
          {isSubmitting ? 'กำลังตรวจสอบคิวว่าง...' : `ยืนยันส่งคำขอจอง (฿${selectedPackage?.price_thb.toLocaleString()})`}
        </button>
      </form>
    </div>
  );
}

export default function BookingNewPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-xs text-slate-400">กำลังโหลด...</div>}>
      <BookingFormContent />
    </Suspense>
  );
}
