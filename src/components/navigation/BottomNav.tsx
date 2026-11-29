'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Camera, Search, Calendar, Inbox, User } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export function BottomNav() {
  const pathname = usePathname();
  const { role } = useAuth();

  const isActive = (path: string) => {
    if (path === '/discover' && pathname === '/discover') return true;
    if (path === '/' && pathname === '/') return true;
    if (path === '/discover/match' && pathname === '/discover/match') return true;
    if (path === '/bookings' && (pathname.startsWith('/bookings') || pathname.startsWith('/inbox'))) return true;
    if (path === '/profile' && pathname.startsWith('/profile')) return true;
    return false;
  };

  const navItems: { href: string; label: string; icon: any; badge?: string }[] = [
    {
      href: '/',
      label: 'หน้าแรก',
      icon: Camera,
    },
    {
      href: '/discover',
      label: 'ค้นหาช่างภาพ',
      icon: Search,
    },
    {
      href: role === 'photographer' ? '/inbox' : '/bookings',
      label: role === 'photographer' ? 'คิวงาน' : 'การจอง',
      icon: role === 'photographer' ? Inbox : Calendar,
    },
    {
      href: '/profile',
      label: 'โปรไฟล์',
      icon: User,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-100 max-w-md mx-auto shadow-lg">
      <div className="flex items-center justify-around h-16 px-1">
        {navItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center flex-1 h-full py-1 transition-colors ${
                active ? 'text-[#FF2D89] font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="relative">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    active ? 'bg-[#FFF0F6] text-[#FF2D89]' : ''
                  }`}
                >
                  <Icon className={`w-4 h-4 transition-transform ${active ? 'scale-110' : ''}`} />
                </div>
                {item.badge && (
                  <span className="absolute -top-1 -right-2 px-1.5 py-0.2 bg-gradient-to-r from-[#FF2D89] to-[#FF8347] text-white text-[9px] font-extrabold rounded-full animate-pulse">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
              {active && (
                <span className="absolute bottom-1 w-1.5 h-1.5 bg-[#FF2D89] rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
