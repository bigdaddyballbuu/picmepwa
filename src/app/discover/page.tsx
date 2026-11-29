'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Sparkles, MapPin, Camera, Star, CheckCircle } from 'lucide-react';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';
import { DEFAULT_TAGS } from '@/lib/constants';

const POPULAR_AREAS = [
  'รอบตัว (ทั้งหมด)',
  'ม.ขอนแก่น (กังสดาล / หลังมอ / คาเฟ่รอบ มข.)',
  'ม.มหาสารคาม (มมส. ใหม่ / ขามเรียง / ท่าขอนยาง)',
  'ม.อุบลราชธานี (มอดินแดง / วารินชำราบ)',
  'ม.เทคโนโลยีสุรนารี (มทส. โคราช / ประโดก)',
  'ม.ราชภัฏอุดรธานี / หนองประจักษ์',
  'ม.นครพนม / ริมโขง',
];

export default function DiscoverPage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'moment' | 'vibe' | 'scene'>('all');
  const [activeTagId, setActiveTagId] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string>('รอบตัว (ทั้งหมด)');
  const [maxBudget, setMaxBudget] = useState<number>(300);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter tags based on selectedCategory tab
  const visibleTags = useMemo(() => {
    if (selectedCategory === 'all') return DEFAULT_TAGS;
    return DEFAULT_TAGS.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  // Filter photographers
  const filteredPhotographers = useMemo(() => {
    return MOCK_PHOTOGRAPHERS.filter((p) => {
      // Area filter
      if (selectedArea !== 'รอบตัว (ทั้งหมด)') {
        // extract university keyword e.g. "ม.ขอนแก่น", "ม.มหาสารคาม"
        const cleanArea = selectedArea.split(' ')[0];
        if (!p.area.includes(cleanArea)) {
          return false;
        }
      }
      // Budget filter (minimum starting package price <= maxBudget)
      const minPrice = Math.min(...(p.packages?.map((pkg) => pkg.price_thb) || [0]));
      if (minPrice > maxBudget) {
        return false;
      }
      // Tag filter
      if (activeTagId) {
        const hasTag = p.tags?.some((t) => t.id === activeTagId);
        if (!hasTag) return false;
      }
      // Search query (name, gear, area)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const nameMatch = p.profile?.full_name.toLowerCase().includes(query);
        const gearMatch = p.equipment.toLowerCase().includes(query);
        const areaMatch = p.area.toLowerCase().includes(query);
        if (!nameMatch && !gearMatch && !areaMatch) return false;
      }
      return true;
    });
  }, [selectedArea, maxBudget, activeTagId, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Bar with Brand & Search */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 pt-3 pb-2.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black text-[#FF2D89] tracking-tight">
                PicMe
              </span>
              <span className="text-[10px] bg-[#FFF0F6] text-[#FF2D89] px-2 py-0.5 rounded-full font-bold">
                เริ่ม ฿59
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">ช่างภาพไอโฟน & กล้องดิจิทัล ราคาเป็นกันเอง</p>
          </div>
          <Link
            href="/discover/match"
            className="flex items-center gap-1.5 bg-gradient-to-r from-[#FF2D89] to-[#FF8347] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm hover:opacity-90 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>จับคู่ตามรูป</span>
          </Link>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาชื่อช่างภาพ, อุปกรณ์ (iPhone/Sony), หรือสถานที่..."
            className="w-full bg-slate-100 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#FF2D89]/30"
          />
        </div>

        {/* Tag Category Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pt-1">
          {[
            { key: 'all', label: 'ทั้งหมด' },
            { key: 'moment', label: '🎯 โอกาส (Moment)' },
            { key: 'vibe', label: '✨ โทนภาพ (Vibe)' },
            { key: 'scene', label: '📍 สถานที่ (Scene)' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setSelectedCategory(tab.key as any);
                setActiveTagId(null);
              }}
              className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-medium transition-all ${
                selectedCategory === tab.key
                  ? 'bg-slate-900 text-white shadow-sm font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tag Chips */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {visibleTags.map((tag) => {
            const isSelected = activeTagId === tag.id;
            return (
              <button
                key={tag.id}
                onClick={() => setActiveTagId(isSelected ? null : tag.id)}
                className={`text-xs px-2.5 py-1 rounded-lg whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#FFF0F6] border-[#FF2D89] text-[#FF2D89] font-bold shadow-xs'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {isSelected ? `✓ ${tag.label_th}` : tag.label_th}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Row: Area & Budget */}
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs">
        {/* Area dropdown */}
        <div className="flex items-center gap-1.5 flex-1 max-w-[210px]">
          <MapPin className="w-3.5 h-3.5 text-[#FF2D89] shrink-0" />
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="bg-transparent font-bold text-slate-800 text-xs focus:outline-none cursor-pointer truncate w-full"
          >
            {POPULAR_AREAS.map((area) => (
              <option key={area} value={area}>
                📍 {area}
              </option>
            ))}
          </select>
        </div>

        {/* Budget Slider */}
        <div className="flex items-center gap-2">
          <span className="text-slate-500">งบไม่เกิน:</span>
          <span className="font-bold text-[#FF2D89]">฿{maxBudget}</span>
          <input
            type="range"
            min={59}
            max={300}
            step={10}
            value={maxBudget}
            onChange={(e) => setMaxBudget(Number(e.target.value))}
            className="w-20 accent-[#FF2D89]"
          />
        </div>
      </div>

      {/* Photographer Feed */}
      <div className="p-4 space-y-4 pb-24">
        {filteredPhotographers.length === 0 ? (
          <div className="text-center py-12 px-4 space-y-3">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-2xl">
              🔍
            </div>
            <h3 className="font-bold text-slate-700 text-base">ไม่พบช่างภาพที่ตรงกับเงื่อนไข</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              ลองปรับงบประมาณ เปลี่ยนย่าน หรือเคลียร์แท็กที่เลือก เพื่อดูช่างภาพคนอื่นๆ
            </p>
            <button
              onClick={() => {
                setActiveTagId(null);
                setSelectedArea('รอบตัว (ทั้งหมด)');
                setMaxBudget(300);
                setSearchQuery('');
              }}
              className="text-xs text-[#FF2D89] font-bold underline"
            >
              รีเซ็ตตัวกรองทั้งหมด
            </button>
          </div>
        ) : (
          filteredPhotographers.map((p) => {
            const startingPrice = Math.min(...(p.packages?.map((pkg) => pkg.price_thb) || [59]));

            return (
              <div
                key={p.id}
                className="bg-white border border-slate-100 rounded-3xl p-4 shadow-xs hover:shadow-md transition-shadow duration-200"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                      <Image
                        src={p.profile?.avatar_url || ''}
                        alt={p.profile?.full_name || ''}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-sm text-slate-900">{p.profile?.full_name}</h3>
                        {p.is_verified && (
                          <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                        <span className="flex items-center text-amber-500 font-bold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400 mr-0.5" />
                          {p.rating_avg.toFixed(2)}
                        </span>
                        <span>•</span>
                        <span>{p.reviews_count} รีวิว</span>
                        <span>•</span>
                        <span className="truncate max-w-[120px]">{p.area}</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-xs bg-[#FFF0F6] text-[#FF2D89] px-2.5 py-1 rounded-xl font-bold shrink-0 flex items-center gap-1">
                    <Camera className="w-3 h-3" />
                    {p.equipment.includes('iPhone') ? 'iPhone' : 'กล้องดิจิทัล'}
                  </span>
                </div>

                {/* Signature Tags */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {p.tags?.slice(0, 4).map((t) => (
                    <span
                      key={t.id}
                      className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded-md font-medium border border-slate-100"
                    >
                      #{t.label_th}
                    </span>
                  ))}
                  {(p.tags?.length || 0) > 4 && (
                    <span className="text-[10px] text-slate-400 px-1 py-0.5">
                      +{(p.tags?.length || 0) - 4}
                    </span>
                  )}
                </div>

                {/* Portfolio Preview 3 Photos */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {p.portfolio?.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="relative aspect-square rounded-xl overflow-hidden bg-slate-100"
                    >
                      <Image
                        src={item.image_url}
                        alt="portfolio preview"
                        fill
                        sizes="(max-width: 768px) 30vw, 150px"
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>

                {/* Bio snippet */}
                <p className="text-xs text-slate-500 line-clamp-2 mt-3 leading-relaxed">
                  {p.bio}
                </p>

                {/* Footer & Action */}
                <div className="mt-3.5 pt-3 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">เริ่มต้นเพียง</span>
                    <span className="text-lg font-black text-[#FF2D89]">
                      ฿{startingPrice}
                    </span>
                  </div>
                  <Link
                    href={`/photographers/${p.id}`}
                    className="bg-gradient-to-r from-[#FF2D89] to-[#FF8347] hover:opacity-90 active:scale-95 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-sm"
                  >
                    ดูแพ็กเกจ & จองเลย
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
