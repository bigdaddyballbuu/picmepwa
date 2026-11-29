import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { BottomNav } from "@/components/navigation/BottomNav";
import { PWAInstallBanner } from "@/components/pwa/PWAInstallBanner";

export const metadata: Metadata = {
  title: "PicMe - หาช่างภาพตรงใจ สไตล์ตรงปก",
  description: "มาร์เก็ตเพลสหาช่างภาพวัยรุ่น นักศึกษา ด้วยระบบแมตช์ Moment / Vibe / Scene ที่แม่นยำที่สุด",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "PicMe",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#ff5a5f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="h-full antialiased">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="min-h-full bg-slate-50 text-slate-800 font-sans selection:bg-rose-100 selection:text-rose-600">
        <AuthProvider>
          {/* Main Mobile Screen Wrapper */}
          <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative flex flex-col pb-20">
            {children}
            <PWAInstallBanner />
            <BottomNav />
          </div>
        </AuthProvider>

        {/* PWA Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js').catch((err) => console.log('SW registration error:', err));
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
