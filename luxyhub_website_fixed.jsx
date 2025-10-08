/*
LuxyHub - Fixed single-file React (TypeScript) component
Place this file as `src/App.tsx` in a Vite + React + TypeScript project.

Quick Setup (run in terminal):
1) Create project (Vite):
   npm create vite@latest luxyhub -- --template react-ts
   cd luxyhub

2) Install deps:
   npm install lucide-react
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p

3) Configure Tailwind (tailwind.config.cjs):
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
}

4) Add Tailwind directives to src/index.css:
@tailwind base;
@tailwind components;
@tailwind utilities;

5) Replace src/App.tsx with this file, ensure src/main.tsx imports './index.css'.

6) Run dev server:
   npm run dev

Notes:
- This component uses Tailwind classes. If you want pure CSS, tell me and I'll convert.
- Requires lucide-react for icons.


--------------------
File starts here
--------------------
*/

import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  ChevronRight,
  Shield,
  Bot,
  Users,
  Star,
  Mail,
  Lock,
  Sparkles,
  Zap,
  Globe,
  ChevronDown,
  Check,
  Cpu,
  FileCode,
  Server,
  Activity
} from 'lucide-react';

const translations = {
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      fivem: 'تشفير FiveM',
      bots: 'بوتات Discord',
      about: 'من نحن',
      contact: 'تواصل معنا',
      login: 'تسجيل الدخول'
    },
    hero: {
      title: 'LuxyHub',
      subtitle: 'حيث تلتقي الفخامة بالتقنية',
      description: 'منصة تشفير سكربتات FiveM وبوتات Discord الأكثر احترافية في الوطن العربي',
      cta1: 'ابدأ الآن',
      cta2: 'تصفح الخدمات',
      stats: {
        clients: 'عميل راضٍ',
        scripts: 'سكربت محمي',
        uptime: 'وقت تشغيل'
      }
    }
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      fivem: 'FiveM Encryption',
      bots: 'Discord Bots',
      about: 'About',
      contact: 'Contact',
      login: 'Login'
    },
    hero: {
      title: 'LuxyHub',
      subtitle: 'Where Luxury Meets Technology',
      description: 'The most professional FiveM script encryption and Discord bots platform in the Arab world',
      cta1: 'Get Started',
      cta2: 'Browse Services',
      stats: {
        clients: 'Happy Clients',
        scripts: 'Protected Scripts',
        uptime: 'Uptime'
      }
    }
  }
};

export default function LuxyHubApp() {
  const [currentLang, setCurrentLang] = useState<'ar' | 'en'>('ar');
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = translations[currentLang];
  const isRTL = currentLang === 'ar';

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className={`font-sans bg-black text-gray-100`}>
      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-colors ${scrolled ? 'backdrop-blur bg-black/70 border-b border-yellow-400/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="text-yellow-400 font-extrabold text-2xl">LuxyHub</div>
              <nav className="hidden md:flex items-center gap-6">
                <button onClick={() => setCurrentPage('home')} className="hover:text-yellow-300">{t.nav.home}</button>
                <div className="relative">
                  <button onClick={() => setShowServicesDropdown((s) => !s)} className="hover:text-yellow-300 flex items-center gap-2">
                    {t.nav.services} <ChevronDown className={`w-4 h-4 transition-transform ${showServicesDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showServicesDropdown && (
                    <div className="absolute mt-2 right-0 bg-black/90 border border-yellow-400/20 rounded-lg p-3 w-48">
                      <button onClick={() => { setCurrentPage('fivem'); setShowServicesDropdown(false); }} className="w-full text-right py-2">{t.nav.fivem}</button>
                      <button onClick={() => { setCurrentPage('bots'); setShowServicesDropdown(false); }} className="w-full text-right py-2">{t.nav.bots}</button>
                    </div>
                  )}
                </div>
                <button onClick={() => setCurrentPage('about')} className="hover:text-yellow-300">{t.nav.about}</button>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-yellow-300">{t.nav.contact}</button>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3">
                <button onClick={() => setCurrentLang((l) => (l === 'ar' ? 'en' : 'ar'))} className="px-3 py-1 border rounded-md border-yellow-400/30">{currentLang === 'ar' ? 'EN' : 'AR'}</button>
                <button className="px-3 py-1 bg-yellow-400 text-black font-bold rounded-md">{t.nav.login}</button>
              </div>

              <div className="md:hidden">
                <button onClick={() => setMobileMenuOpen(true)} className="p-2 border rounded-md">
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-yellow-400/10">
            <div className="p-4 flex items-center justify-between">
              <div className="font-bold text-xl">LuxyHub</div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-4 pb-6 flex flex-col gap-3">
              <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="text-right">{t.nav.home}</button>
              <button onClick={() => { setCurrentPage('fivem'); setMobileMenuOpen(false); }} className="text-right">{t.nav.fivem}</button>
              <button onClick={() => { setCurrentPage('bots'); setMobileMenuOpen(false); }} className="text-right">{t.nav.bots}</button>
              <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="text-right">{t.nav.about}</button>
              <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="text-right">{t.nav.contact}</button>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="pt-20">
        {/* Hero */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.08),transparent_50%)]"></div>

          {/* Animated particles (simple, safe) */}
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`
              }} className="absolute w-2 h-2 rounded-full bg-yellow-400/20 animate-pulse" />
            ))}
          </div>

          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-extrabold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent drop-shadow-2xl">{t.hero.title}</h1>
            <p className="mt-6 text-xl md:text-2xl text-yellow-400/90">{t.hero.subtitle}</p>
            <p className="mt-4 text-gray-300 max-w-3xl mx-auto">{t.hero.description}</p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => setCurrentPage('fivem')} className="px-10 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 font-bold text-black flex items-center gap-3">
                <Sparkles className="w-5 h-5" /> {t.hero.cta1} <ChevronRight className="w-4 h-4" />
              </button>

              <button onClick={() => setShowServicesDropdown((s) => !s)} className="px-8 py-3 rounded-xl border border-yellow-400 text-yellow-400 font-bold flex items-center gap-3">
                {t.hero.cta2} <ChevronDown className={`w-4 h-4 ${showServicesDropdown ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {showServicesDropdown && (
              <div className="mt-6 bg-black/80 backdrop-blur rounded-2xl border border-yellow-400/20 inline-block p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button onClick={() => { setCurrentPage('fivem'); setShowServicesDropdown(false); }} className="p-4 rounded-lg text-right">
                    <div className="flex justify-end items-center gap-3">
                      <div className="bg-yellow-400/20 p-3 rounded-md"><Shield className="w-5 h-5 text-yellow-400" /></div>
                      <div className="text-right">
                        <div className="font-bold text-yellow-400">{t.nav.fivem}</div>
                        <div className="text-gray-400 text-sm">124 {currentLang === 'ar' ? 'ر.س' : 'SAR'}</div>
                      </div>
                    </div>
                  </button>

                  <button onClick={() => { setCurrentPage('bots'); setShowServicesDropdown(false); }} className="p-4 rounded-lg text-right">
                    <div className="flex justify-end items-center gap-3">
                      <div className="bg-cyan-400/10 p-3 rounded-md"><Bot className="w-5 h-5 text-cyan-400" /></div>
                      <div className="text-right">
                        <div className="font-bold text-cyan-400">{t.nav.bots}</div>
                        <div className="text-gray-400 text-sm">{currentLang === 'ar' ? 'من' : 'From'} 299 {currentLang === 'ar' ? 'ر.س' : 'SAR'}</div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Stats */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[{ number: '500+', label: t.hero.stats.clients }, { number: '2000+', label: t.hero.stats.scripts }, { number: '99.9%', label: t.hero.stats.uptime }].map((s, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-yellow-400">{s.number}</div>
                  <div className="text-gray-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Services */}
        <section className="py-20 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-500">خدماتنا</h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div onClick={() => setCurrentPage('fivem')} className="p-6 rounded-2xl border border-yellow-400/10 hover:scale-105 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center"><Shield className="w-6 h-6 text-white" /></div>
                  <div>
                    <div className="font-bold text-yellow-400">تشفير FiveM</div>
                    <div className="text-gray-400">حماية متقدمة لسكربتاتك</div>
                  </div>
                </div>
              </div>

              <div onClick={() => setCurrentPage('bots')} className="p-6 rounded-2xl border border-yellow-400/10 hover:scale-105 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center"><Bot className="w-6 h-6 text-white" /></div>
                  <div>
                    <div className="font-bold text-cyan-400">بوتات Discord</div>
                    <div className="text-gray-400">بوتات ذكية لإدارة السيرفر</div>
                  </div>
                </div>
              </div>

              <div onClick={() => setCurrentPage('contact')} className="p-6 rounded-2xl border border-yellow-400/10 hover:scale-105 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"><Users className="w-6 h-6 text-white" /></div>
                  <div>
                    <div className="font-bold text-green-400">دعم فني 24/7</div>
                    <div className="text-gray-400">فريق متخصص جاهز لمساعدتك</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Simple footer */}
        <footer className="py-8 px-4 bg-black border-t border-yellow-400/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-400">© {new Date().getFullYear()} LuxyHub. جميع الحقوق محفوظة.</div>
            <div className="flex items-center gap-4">
              <a href="#contact" className="text-gray-300 hover:text-yellow-300">تواصل</a>
              <a href="#" className="text-gray-300 hover:text-yellow-300">سياسة الخصوصية</a>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}
