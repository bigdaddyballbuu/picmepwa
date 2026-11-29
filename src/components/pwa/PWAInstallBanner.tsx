'use client';

import React, { useState, useEffect } from 'react';
import { Download, X, Share, PlusSquare, Smartphone, Check } from 'lucide-react';

export function PWAInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Check if already running in standalone mode (already installed as PWA)
    const isStandaloneMode =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    if (isStandaloneMode) {
      setIsStandalone(true);
      return;
    }

    // Detect iOS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    // Check if user dismissed banner recently
    const dismissed = localStorage.getItem('picme_pwa_banner_dismissed');
    if (!dismissed) {
      setShowBanner(true);
    }

    // Listen for Android/Chrome install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      // Android / Chrome direct prompt
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      // Show instructional modal (especially for iOS Safari)
      setShowModal(true);
    }
  };

  const handleDismiss = () => {
    setShowBanner(false);
    try {
      localStorage.setItem('picme_pwa_banner_dismissed', 'true');
    } catch {
      // ignore
    }
  };

  if (isStandalone || !showBanner) return null;

  return (
    <>
      {/* Floating Slim Banner on Top of BottomNav */}
      <div className="fixed bottom-18 left-3 right-3 max-w-[420px] mx-auto z-40 animate-bounce-subtle">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-2.5 px-3.5 shadow-xl border border-slate-700/60 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FF2D89] to-[#FF8347] flex items-center justify-center shrink-0 shadow-sm">
              <Smartphone className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate flex items-center gap-1">
                <span>ติดตั้ง PicMe บนมือถือ</span>
                <span className="text-[9px] bg-[#FF2D89] px-1.5 py-0.2 rounded-full font-black">ฟรี</span>
              </p>
              <p className="text-[10px] text-slate-300 truncate">
                เปิดไวเต็มจอ ไม่ต้องโหลดผ่าน App Store
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={handleInstallClick}
              className="bg-gradient-to-r from-[#FF2D89] to-[#FF8347] hover:opacity-90 active:scale-95 text-white font-black text-[11px] px-3 py-1.5 rounded-xl shadow-xs transition-all flex items-center gap-1"
            >
              <Download className="w-3 h-3 stroke-[2.5]" />
              <span>ติดตั้ง</span>
            </button>
            <button
              onClick={handleDismiss}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Instructional Modal (How to Install on iPhone / Android) */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl space-y-4 animate-slide-up text-slate-800"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-2xl bg-[#FFF0F6] flex items-center justify-center text-[#FF2D89]">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">วิธีติดตั้ง PicMe บนมือถือ</h3>
                  <p className="text-[11px] text-slate-400">ใช้งานเหมือนแอปจริง 100%</p>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* iOS Instructions */}
            {isIOS ? (
              <div className="bg-slate-50 rounded-2xl p-3.5 space-y-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#FF2D89]">
                  <span>สำหรับ iPhone / iPad (Safari)</span>
                </div>
                <div className="space-y-2 text-slate-600">
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#FF2D89] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      1
                    </span>
                    <p>
                      แตะที่ปุ่ม <strong>&quot;แชร์&quot; (Share)</strong>{' '}
                      <Share className="w-3.5 h-3.5 inline text-blue-500" /> ที่แถบเมนูด้านล่างของ Safari
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#FF2D89] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      2
                    </span>
                    <p>
                      เลื่อนลงมาแล้วเลือกเมนู <strong>&quot;เพิ่มไปยังหน้าจอโฮม&quot; (Add to Home Screen)</strong>{' '}
                      <PlusSquare className="w-3.5 h-3.5 inline text-slate-700" />
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#FF2D89] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      3
                    </span>
                    <p>
                      กด <strong>&quot;เพิ่ม&quot; (Add)</strong> มุมขวาบน จะมีไอคอน PicMe อยู่บนหน้าจอมือถือทันที!
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Android / Other Browsers Instructions */
              <div className="bg-slate-50 rounded-2xl p-3.5 space-y-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#FF2D89]">
                  <span>สำหรับ Android / Chrome</span>
                </div>
                <div className="space-y-2 text-slate-600">
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#FF2D89] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      1
                    </span>
                    <p>
                      แตะที่เมนู <strong>จุดสามจุด (•••)</strong> ที่มุมขวาบนของเบราว์เซอร์
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#FF2D89] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      2
                    </span>
                    <p>
                      เลือก <strong>&quot;ติดตั้งแอป&quot;</strong> หรือ <strong>&quot;เพิ่มลงในหน้าจอหลัก&quot;</strong>
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#FF2D89] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      3
                    </span>
                    <p>
                      กดยืนยันการติดตั้ง ไอคอนแอป PicMe จะปรากฏในหน้ารวมแอปของมือถือ
                    </p>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowModal(false)}
              className="w-full py-3 bg-gradient-to-r from-[#FF2D89] to-[#FF8347] text-white font-bold text-xs rounded-xl shadow-md active:scale-98"
            >
              เข้าใจแล้ว
            </button>
          </div>
        </div>
      )}
    </>
  );
}
