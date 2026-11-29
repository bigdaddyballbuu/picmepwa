'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, Trash2, Plus, Check, AlertCircle, Camera } from 'lucide-react';
import { compressImage } from '@/lib/image-compression';
import { DEFAULT_TAGS, POPULAR_AREAS } from '@/lib/constants';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';
import { Package } from '@/types/database.types';

export default function ProfileEditPage() {
  const router = useRouter();
  const initial = MOCK_PHOTOGRAPHERS[0];

  const [bio, setBio] = useState(initial.bio);
  const [equipment, setEquipment] = useState(initial.equipment);
  const [area, setArea] = useState(initial.area);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(
    initial.tags?.map((t) => t.id) || []
  );

  const [packages, setPackages] = useState<Package[]>(initial.packages || []);
  const [portfolio, setPortfolio] = useState<{ id: string; image_url: string; caption?: string }[]>(
    initial.portfolio || []
  );

  const [isCompressing, setIsCompressing] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Tag toggle with max 5 constraint
  const toggleTag = (tagId: string) => {
    if (selectedTagIds.includes(tagId)) {
      setSelectedTagIds(selectedTagIds.filter((id) => id !== tagId));
    } else {
      if (selectedTagIds.length >= 5) {
        alert('เลือก Signature Tags ได้สูงสุด 5 แท็กเท่านั้นครับ');
        return;
      }
      setSelectedTagIds([...selectedTagIds, tagId]);
    }
  };

  // Client-side image upload with compression
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsCompressing(true);
    try {
      const file = files[0];
      const compressed = await compressImage(file);
      // In production, upload `compressed` to Supabase Storage bucket 'portfolio'
      const fakeUrl = URL.createObjectURL(compressed);

      setPortfolio([
        ...portfolio,
        {
          id: 'port-' + Date.now(),
          image_url: fakeUrl,
          caption: 'ผลงานใหม่ (อัปโหลดและบีบอัดแล้ว)',
        },
      ]);
    } catch (err) {
      console.error(err);
      alert('เกิดข้อผิดพลาดในการบีบอัดรูปภาพ');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDeletePhoto = (id: string) => {
    setPortfolio(portfolio.filter((p) => p.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      router.push('/profile');
    }, 800);
  };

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
        <span className="font-bold text-sm text-slate-800">แก้ไขข้อมูลช่างภาพ</span>
        <div className="w-8" />
      </div>

      <form onSubmit={handleSave} className="p-4 space-y-5">
        {/* Basic Info */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            ข้อมูลทั่วไปและอุปกรณ์
          </h2>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              รุ่นอุปกรณ์ที่ใช้ถ่าย (iPhone / กล้อง)
            </label>
            <input
              type="text"
              required
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              placeholder="เช่น iPhone 15 Pro Max หรือ Sony A7IV"
              className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl px-3 py-2.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              พื้นที่รับงานหลัก
            </label>
            <input
              type="text"
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="เช่น ม.เชียงใหม่ / นิมมาน, สยาม / จุฬาฯ"
              className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl px-3 py-2.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              ไบโอแนะนำตัว / สไตล์การถ่าย
            </label>
            <textarea
              rows={3}
              required
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="เล่าสไตล์การถ่าย เช่น เน้นแคนดิด สอนโพสท์ท่า ฯลฯ"
              className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>
        </div>

        {/* Signature Tags Rule: Max 5 tags, >=3 photos each */}
        <div className="space-y-2 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xs font-bold text-slate-800">
                Signature Tags (เลือกได้สูงสุด 5 แท็ก)
              </h2>
              <p className="text-[11px] text-slate-400">
                เลือกแท็กที่ตรงกับสไตล์ที่คุณถนัดที่สุด ({selectedTagIds.length}/5)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {DEFAULT_TAGS.map((tag) => {
              const isSelected = selectedTagIds.includes(tag.id);
              return (
                <button
                  type="button"
                  key={tag.id}
                  onClick={() => toggleTag(tag.id)}
                  className={`text-xs px-2.5 py-1.5 rounded-xl font-medium transition-all border ${
                    isSelected
                      ? 'bg-rose-50 border-rose-300 text-rose-600 font-bold shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {isSelected ? `✓ ${tag.label_th}` : tag.label_th}
                </button>
              );
            })}
          </div>

          <div className="bg-amber-50 rounded-xl p-2.5 text-[11px] text-amber-900 flex items-start gap-1.5 mt-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.2" />
            <span>
              <strong>เงื่อนไขสไตล์ตรงปก:</strong> แต่ละ Signature Tag จะต้องมีผลงานรูปถ่ายในพอร์ตโฟลิโออย่างน้อย 3 ภาพขึ้นไปเพื่อพิสูจน์ฝีมือ
            </span>
          </div>
        </div>

        {/* Portfolio Gallery Upload with Client-Side Compression */}
        <div className="space-y-2 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xs font-bold text-slate-800">
                แกลเลอรีผลงาน (บีบอัดรูป WebP อัตโนมัติ)
              </h2>
              <p className="text-[11px] text-slate-400">
                รูปถ่ายขนาดไม่เกิน 800KB เพื่อให้โหลดเร็วบนมือถือ
              </p>
            </div>
            {isCompressing && (
              <span className="text-[11px] text-rose-500 font-bold animate-pulse">
                กำลังบีบอัดรูป...
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {portfolio.map((item) => (
              <div
                key={item.id}
                className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 group border border-slate-200"
              >
                <Image src={item.image_url} alt="port" fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => handleDeletePhoto(item.id)}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center opacity-80 hover:opacity-100 active:scale-95"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Upload Button */}
            <label className="aspect-square rounded-xl border-2 border-dashed border-slate-300 hover:border-rose-400 bg-slate-50 flex flex-col items-center justify-center text-slate-400 hover:text-rose-500 cursor-pointer transition-colors">
              <Upload className="w-5 h-5 mb-1" />
              <span className="text-[10px] font-bold">+ อัปโหลดภาพ</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={isCompressing}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 text-white font-bold text-sm rounded-2xl shadow-lg active:scale-98 transition-all"
        >
          {savedSuccess ? 'บันทึกเรียบร้อย! ✓' : 'บันทึกการเปลี่ยนแปลง'}
        </button>
      </form>
    </div>
  );
}
