'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Camera,
  MapPin,
  Star,
  CheckCircle,
  Clock,
  Image as ImageIcon,
  Check,
  Share2,
  ShieldCheck,
  ShieldAlert,
  Lock,
} from 'lucide-react';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';

export default function PhotographerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { bookings, user, submitReport, blockUser } = useAuth();
  const photographerId = params.id as string;

  const photographer = MOCK_PHOTOGRAPHERS.find((p) => p.id === photographerId) || MOCK_PHOTOGRAPHERS[0];
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [showOptions, setShowOptions] = useState(false);

  const handleReport = () => {
    const reason = prompt(`ระบุเหตุผลในการรายงานช่างภาพ ${photographer.profile?.full_name}:`);
    if (reason && reason.trim()) {
      submitReport('profile', photographer.id, reason.trim());
      alert('ส่งรายงานเรียบร้อยแล้ว แอดมินจะดำเนินการตรวจสอบ');
    }
    setShowOptions(false);
  };

  const handleBlock = () => {
    if (confirm(`คุณต้องการบล็อกช่างภาพ ${photographer.profile?.full_name} ใช่หรือไม่? หลังจากบล็อกจะไม่สามารถจองคิวหรือส่งข้อความหากันได้`)) {
      blockUser(photographer.id);
      alert('บล็อกผู้ใช้เรียบร้อยแล้ว');
      setShowOptions(false);
    }
  };

  // Relevant completed reviews for this photographer
  const reviews = bookings
    .filter((b) => b.photographer_id === photographer.id && b.review && !b.review.is_hidden)
    .map((b) => b.review!);

  return (
    <div className="flex flex-col min-h-screen pb-28">
      {/* Top Navigation */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="font-bold text-sm text-slate-800">โปรไฟล์ช่างภาพ</span>
        <div className="flex items-center gap-1 relative">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: photographer.profile?.full_name,
                  url: window.location.href,
                });
              }
            }}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95 text-xs font-bold"
          >
            •••
          </button>
          {showOptions && (
            <div className="absolute right-0 top-10 bg-white border border-slate-100 rounded-xl shadow-lg py-1 w-36 z-50 text-xs">
              <button
                onClick={handleReport}
                className="w-full text-left px-3 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 font-medium"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                รายงานโปรไฟล์
              </button>
              <button
                onClick={handleBlock}
                className="w-full text-left px-3 py-2 text-rose-600 hover:bg-rose-50 flex items-center gap-1.5 font-bold"
              >
                <Lock className="w-3.5 h-3.5" />
                บล็อกช่างภาพ
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Profile Header */}
      <div className="p-4 bg-gradient-to-b from-[#FFF0F6] to-white">
        <div className="flex items-center gap-3.5">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-white shadow-md shrink-0">
            <Image
              src={photographer.profile?.avatar_url || ''}
              alt={photographer.profile?.full_name || ''}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-base text-slate-900 truncate">
                {photographer.profile?.full_name}
              </h1>
              {photographer.is_verified && (
                <CheckCircle className="w-4 h-4 text-[#FF2D89] fill-[#FF2D89] text-white shrink-0" />
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
              <span className="flex items-center text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-0.5" />
                {photographer.rating_avg.toFixed(2)}
              </span>
              <span>•</span>
              <span>{photographer.reviews_count} รีวิว</span>
            </div>
            <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{photographer.area}</span>
            </p>
          </div>
        </div>

        {/* Gear badge & verified promise */}
        <div className="mt-3.5 flex flex-wrap gap-2">
          <div className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 px-2.5 py-1 rounded-xl text-xs font-semibold">
            <Camera className="w-3.5 h-3.5 text-slate-500" />
            <span>อุปกรณ์: {photographer.equipment}</span>
          </div>
          <div className="inline-flex items-center gap-1 bg-[#FFF0F6] text-[#FF2D89] px-2.5 py-1 rounded-xl text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF2D89]" />
            <span>การันตีสไตล์ตรงปก</span>
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs text-slate-600 mt-3 leading-relaxed whitespace-pre-line bg-white/70 p-3 rounded-2xl border border-slate-100">
          {photographer.bio}
        </p>

        {/* Signature Tags */}
        <div className="mt-3">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
            สไตล์เด่นประจำตัว (Signature Tags)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {photographer.tags?.map((tag) => (
              <span
                key={tag.id}
                className="text-xs bg-[#FFF0F6] text-[#FF2D89] px-2.5 py-1 rounded-xl font-medium border border-pink-100"
              >
                #{tag.label_th}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Gallery Section */}
      <div className="px-4 py-3 border-t border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900">แกลเลอรีผลงาน (Portfolio)</h2>
            <p className="text-[11px] text-slate-400">รูปถ่ายจริงโดยช่างภาพคนนี้</p>
          </div>
          <span className="text-xs text-slate-500">{photographer.portfolio?.length || 0} ภาพ</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {photographer.portfolio?.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item.image_url)}
              className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 cursor-pointer group shadow-xs active:scale-95 transition-transform"
            >
              <Image
                src={item.image_url}
                alt={item.caption || 'portfolio'}
                fill
                sizes="(max-width: 768px) 33vw, 200px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Packages Section (฿59, ฿99, ฿179) */}
      <div className="px-4 py-4 border-t border-slate-100">
        <div className="mb-3">
          <h2 className="text-sm font-extrabold text-slate-900">แพ็กเกจราคาเป็นกันเอง</h2>
          <p className="text-[11px] text-slate-400">เลือกแพ็กเกจที่ต้องการ แล้วกดจองได้ทันที</p>
        </div>

        <div className="space-y-3">
          {photographer.packages?.map((pkg) => (
            <div
              key={pkg.id}
              className="border border-slate-200/80 rounded-2xl p-4 bg-white shadow-xs hover:border-[#FF2D89]/40 transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{pkg.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{pkg.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xl font-black text-[#FF2D89]">
                    ฿{pkg.price_thb}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                <span className="flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {pkg.duration_hours >= 1 ? `${pkg.duration_hours} ชม.` : `${pkg.duration_hours * 60} นาที`}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 font-medium">
                  <ImageIcon className="w-3.5 h-3.5 text-slate-400" />
                  แต่งรูป {pkg.edited_photos_count} ภาพ
                </span>
              </div>

              <Link
                href={`/bookings/new?photographerId=${photographer.id}&packageId=${pkg.id}`}
                className="mt-3.5 w-full block text-center bg-gradient-to-r from-[#FF2D89] to-[#FF8347] hover:opacity-90 active:scale-98 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm"
              >
                เลือกแพ็กเกจนี้ (฿{pkg.price_thb})
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews & Style Match Section */}
      <div className="px-4 py-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900">รีวิวจากลูกค้าจริง</h2>
            <p className="text-[11px] text-slate-400">เฉพาะผู้ที่ถ่ายงานสำเร็จเท่านั้นที่รีวิวได้</p>
          </div>
          <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-lg text-xs font-bold">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            {photographer.rating_avg.toFixed(2)} / 5.0
          </div>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-6 bg-slate-50 rounded-2xl text-xs text-slate-400">
            ยังไม่มีรีวิวสำหรับช่างภาพคนนี้ ร่วมงานและเป็นคนแรกที่รีวิวเลย!
          </div>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-slate-50/80 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  {rev.style_match && (
                    <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-bold flex items-center gap-1 border border-emerald-100">
                      <Check className="w-3 h-3" />
                      สไตล์ตรงปก 100%
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">{rev.comment}</p>

                {/* Photographer reply */}
                {rev.reply_text && (
                  <div className="bg-white rounded-xl p-2.5 border border-slate-100 mt-2">
                    <p className="text-[11px] font-bold text-[#FF2D89] flex items-center gap-1">
                      การตอบกลับจากช่างภาพ:
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{rev.reply_text}</p>
                  </div>
                )}
              </div>
            ))}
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
            <Image
              src={selectedPhoto}
              alt="fullscreen preview"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
