'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, Check, ArrowRight, RotateCcw, ThumbsUp } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MOCK_PHOTO_PICKER_ITEMS, MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';
import { DEFAULT_TAGS } from '@/lib/constants';
import { calculateMatchScore } from '@/lib/matching';

export default function MatchPage() {
  const router = useRouter();
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const toggleSelectPhoto = (id: string) => {
    if (selectedPhotoIds.includes(id)) {
      setSelectedPhotoIds(selectedPhotoIds.filter((pId) => pId !== id));
    } else {
      if (selectedPhotoIds.length >= 5) {
        return; // Max 5 photos
      }
      setSelectedPhotoIds([...selectedPhotoIds, id]);
    }
  };

  // Extract all tag IDs from selected photos
  const selectedTagIds = Array.from(
    new Set(
      MOCK_PHOTO_PICKER_ITEMS.filter((p) => selectedPhotoIds.includes(p.id)).flatMap(
        (p) => p.tagIds
      )
    )
  );

  // Compute ranking of photographers
  const rankedPhotographers = MOCK_PHOTOGRAPHERS.map((photographer) => {
    const photoTagIds = photographer.tags?.map((t) => t.id) || [];
    const scoreResult = calculateMatchScore(selectedTagIds, photoTagIds, DEFAULT_TAGS);
    return {
      ...photographer,
      matchPercentage: scoreResult.matchPercentage,
      matchedTags: scoreResult.matchedTags,
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);

  const handleFinishMatch = () => {
    if (selectedPhotoIds.length < 3) return;
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedPhotoIds([]);
    setShowResults(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-rose-500 fill-rose-500" />
              หาช่างภาพตามมู้ด
            </h1>
            <p className="text-xs text-slate-500">
              {showResults
                ? `พบช่างภาพที่ตรงกับมู้ดคุณ ${rankedPhotographers.length} คน`
                : 'เลือกรูปที่คุณชอบ 3 - 5 รูป เพื่อจับคู่ช่างภาพ'}
            </p>
          </div>
          {selectedPhotoIds.length > 0 && (
            <button
              onClick={handleReset}
              className="text-xs text-slate-500 flex items-center gap-1 hover:text-rose-500 p-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              เริ่มใหม่
            </button>
          )}
        </div>

        {/* Progress Bar & Status Pill */}
        {!showResults && (
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  selectedPhotoIds.length >= 3 ? 'bg-rose-500' : 'bg-amber-400'
                }`}
                style={{ width: `${(selectedPhotoIds.length / 5) * 100}%` }}
              />
            </div>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                selectedPhotoIds.length >= 3
                  ? 'bg-rose-50 text-rose-600'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {selectedPhotoIds.length}/5 รูป
            </span>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="p-4 flex-1">
        {!showResults ? (
          <>
            {/* Instruction Tip */}
            <div className="bg-gradient-to-r from-rose-50 to-orange-50 p-3 rounded-2xl mb-4 border border-rose-100/60">
              <p className="text-xs text-rose-900 leading-relaxed font-medium">
                💡 <span className="font-semibold">ระบบ Moment / Vibe / Scene:</span> แตะรูปที่สะท้อนสไตล์ที่คุณชอบมากที่สุด ระบบจะคำนวณช่างภาพที่มี Signature Tags ตรงกับคุณทันที!
              </p>
            </div>

            {/* Photo Selection Grid */}
            <div className="grid grid-cols-2 gap-3 pb-24">
              {MOCK_PHOTO_PICKER_ITEMS.map((photo) => {
                const isSelected = selectedPhotoIds.includes(photo.id);
                return (
                  <div
                    key={photo.id}
                    onClick={() => toggleSelectPhoto(photo.id)}
                    className={`relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer group shadow-sm transition-all duration-200 ${
                      isSelected
                        ? 'ring-4 ring-rose-500 scale-[0.98]'
                        : 'hover:opacity-90 active:scale-95'
                    }`}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 300px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    {/* Checkbox badge */}
                    <div
                      className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-rose-500 text-white shadow-md scale-105'
                          : 'bg-black/30 backdrop-blur-sm text-transparent border border-white/60'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>

                    {/* Caption */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5">
                      <p className="text-white text-xs font-medium line-clamp-2 leading-tight drop-shadow-sm">
                        {photo.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Floating Action Button */}
            <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto px-4 pointer-events-none z-40">
              <button
                disabled={selectedPhotoIds.length < 3}
                onClick={handleFinishMatch}
                className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2 pointer-events-auto transition-all ${
                  selectedPhotoIds.length >= 3
                    ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white hover:from-rose-600 hover:to-rose-700 active:scale-[0.98]'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>
                  {selectedPhotoIds.length < 3
                    ? `เลือกอีก ${3 - selectedPhotoIds.length} รูป เพื่อแมตช์`
                    : 'แมตช์ช่างภาพเลย ✨'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          /* Matched Results View */
          <div className="space-y-4 pb-20">
            {/* Top Match Highlight Banner */}
            <div className="bg-gradient-to-br from-rose-500 via-rose-600 to-orange-500 rounded-3xl p-5 text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-block px-2.5 py-1 bg-white/20 backdrop-blur-sm text-xs font-semibold rounded-full mb-2">
                  🏆 แมตช์สูงสุดอันดับ 1
                </span>
                <h2 className="text-xl font-extrabold">{rankedPhotographers[0]?.profile?.full_name}</h2>
                <p className="text-xs text-rose-100 mt-1">
                  ตรงกับสไตล์ที่คุณเลือกถึง{' '}
                  <span className="text-base font-black text-amber-200">
                    {rankedPhotographers[0]?.matchPercentage}%
                  </span>
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {rankedPhotographers[0]?.matchedTags.map((tag) => (
                    <span
                      key={tag.id}
                      className="px-2 py-0.5 bg-white/25 backdrop-blur-sm rounded-lg text-[11px] font-medium"
                    >
                      ✓ {tag.label_th}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/photographers/${rankedPhotographers[0]?.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 bg-white text-rose-600 font-bold text-xs px-4 py-2 rounded-xl shadow-md active:scale-95"
                >
                  ดูโปรไฟล์และจองเลย
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <h3 className="text-sm font-bold text-slate-800 pt-2">
              ช่างภาพทั้งหมดที่ตรงกับไวบ์ของคุณ ({rankedPhotographers.length})
            </h3>

            {/* Ranked List */}
            <div className="space-y-3">
              {rankedPhotographers.map((p, index) => (
                <Link
                  key={p.id}
                  href={`/photographers/${p.id}`}
                  className="block bg-white border border-slate-100 rounded-2xl p-3.5 shadow-sm hover:border-rose-200 transition-all active:scale-[0.99]"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                      <Image
                        src={p.profile?.avatar_url || ''}
                        alt={p.profile?.full_name || ''}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-slate-900 truncate">
                          {p.profile?.full_name}
                        </h4>
                        <span
                          className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${
                            p.matchPercentage >= 70
                              ? 'bg-rose-50 text-rose-600'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {p.matchPercentage}% แมตช์
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {p.equipment} • {p.area}
                      </p>
                      {/* Matched Tags */}
                      <div className="flex flex-wrap gap-1 mt-2">
                        {p.matchedTags.slice(0, 3).map((tag) => (
                          <span
                            key={tag.id}
                            className="text-[10px] bg-rose-50 text-rose-600 px-1.5 py-0.5 rounded-md font-medium"
                          >
                            ✓ {tag.label_th}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Portfolio Strip */}
                  <div className="grid grid-cols-3 gap-1.5 mt-3 pt-2.5 border-t border-slate-50">
                    {p.portfolio?.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="relative aspect-square rounded-xl overflow-hidden bg-slate-100"
                      >
                        <Image
                          src={item.image_url}
                          alt="portfolio"
                          fill
                          sizes="(max-width: 768px) 30vw, 150px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-500 font-medium">
                      เริ่มต้น <strong className="text-slate-800 font-bold">฿{p.packages?.[0]?.price_thb.toLocaleString()}</strong>
                    </span>
                    <span className="text-rose-500 font-bold flex items-center gap-0.5">
                      ดูรายละเอียด &gt;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
