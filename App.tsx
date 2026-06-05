import { useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import HomeDashboard from './screens/HomeDashboard';
import LiveMonitoring from './screens/LiveMonitoring';
import SystemDetails from './screens/SystemDetails';
import DailyProduction from './screens/DailyProduction';
import MonthlySavings from './screens/MonthlySavings';
import CustomerSupport from './screens/CustomerSupport';
import SolarCalculator from './screens/SolarCalculator';
import InstallationProgress from './screens/InstallationProgress';
import BatteryMonitoring from './screens/BatteryMonitoring';
import Notifications from './screens/Notifications';
import ProfileWarranty from './screens/ProfileWarranty';

const screens = [
  { id: 'splash', label: '01 Splash', component: <SplashScreen /> },
  { id: 'onboarding', label: '02 Onboarding', component: <OnboardingScreen /> },
  { id: 'login', label: '03 Login', component: <LoginScreen /> },
  { id: 'home', label: '04 Dashboard', component: <HomeDashboard /> },
  { id: 'live', label: '05 Live Monitor', component: <LiveMonitoring /> },
  { id: 'system', label: '06 System Details', component: <SystemDetails /> },
  { id: 'daily', label: '07 Daily Production', component: <DailyProduction /> },
  { id: 'savings', label: '08 Monthly Savings', component: <MonthlySavings /> },
  { id: 'support', label: '09 Customer Support', component: <CustomerSupport /> },
  { id: 'calculator', label: '10 Solar Calculator', component: <SolarCalculator /> },
  { id: 'installation', label: '11 Installation', component: <InstallationProgress /> },
  { id: 'battery', label: '12 Battery Monitor', component: <BatteryMonitoring /> },
  { id: 'notifications', label: '13 Notifications', component: <Notifications /> },
  { id: 'profile', label: '14 Profile & Warranty', component: <ProfileWarranty /> },
];

// Navigation items for bottom bar inside phones
const navItems = [
  { icon: '🏠', label: 'Home', screen: 'home' },
  { icon: '⚡', label: 'Live', screen: 'live' },
  { icon: '📊', label: 'Analytics', screen: 'daily' },
  { icon: '🔋', label: 'Battery', screen: 'battery' },
  { icon: '👤', label: 'Profile', screen: 'profile' },
];

function BottomNav({ active, onNav }: { active: string; onNav: (id: string) => void }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-50"
      style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(0,0,0,0.06)', paddingBottom: 8 }}>
      <div className="flex justify-around items-center pt-2 pb-1 px-2">
        {navItems.map((n) => (
          <button key={n.screen} onClick={() => onNav(n.screen)}
            className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all"
            style={active === n.screen ? { background: 'rgba(253,196,0,0.15)' } : {}}>
            <span className="text-[16px]">{n.icon}</span>
            <span className="text-[8px] font-semibold" style={{ color: active === n.screen ? '#FDC400' : '#94a3b8' }}>
              {n.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SinglePhoneView({ screen, onBack, onNav }: { screen: typeof screens[0]; onBack: () => void; onNav: (id: string) => void }) {
  const showNav = !['splash', 'onboarding', 'login'].includes(screen.id);
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Back button */}
      <button onClick={onBack}
        className="flex items-center gap-2 px-4 py-2 rounded-full glass card-shadow text-blue-950 text-sm font-semibold hover:scale-105 transition-transform">
        ← Back to Moodboard
      </button>

      {/* Phone with nav */}
      <div className="relative" style={{ width: 280, minHeight: 580 }}>
        <div className="relative rounded-[44px] overflow-hidden phone-shadow"
          style={{ width: 280, minHeight: 580, background: '#1a1a1a', padding: '3px' }}>
          {/* Side buttons */}
          <div className="absolute left-[-3px] top-[88px] w-[3px] h-8 bg-[#2a2a2a] rounded-l-sm" />
          <div className="absolute left-[-3px] top-[130px] w-[3px] h-12 bg-[#2a2a2a] rounded-l-sm" />
          <div className="absolute left-[-3px] top-[190px] w-[3px] h-12 bg-[#2a2a2a] rounded-l-sm" />
          <div className="absolute right-[-3px] top-[130px] w-[3px] h-16 bg-[#2a2a2a] rounded-r-sm" />
          <div className="relative rounded-[42px] overflow-hidden" style={{ background: '#000', minHeight: 574 }}>
            {/* Status bar */}
            <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 pt-2 pb-1" style={{ height: 44 }}>
              <span className="text-[11px] font-semibold text-white/90">9:41</span>
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[90px] h-[28px] bg-black rounded-full" />
              <div className="flex items-center gap-1">
                <svg viewBox="0 0 16 12" fill="white" width="14" height="10">
                  <rect x="0" y="3" width="3" height="9" rx="0.5" opacity="0.4"/>
                  <rect x="4.5" y="2" width="3" height="10" rx="0.5" opacity="0.6"/>
                  <rect x="9" y="0" width="3" height="12" rx="0.5" opacity="0.8"/>
                  <rect x="13.5" y="0" width="2.5" height="12" rx="0.5"/>
                </svg>
                <svg viewBox="0 0 25 12" fill="white" width="22" height="11">
                  <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="white" strokeOpacity="0.35" fill="none"/>
                  <rect x="2" y="2" width="17" height="8" rx="2" fill="white"/>
                </svg>
              </div>
            </div>
            {/* Content */}
            <div className="relative overflow-hidden rounded-[42px]" style={{ minHeight: 574, paddingBottom: showNav ? 72 : 0 }}>
              {screen.component}
            </div>
            {/* Bottom nav */}
            {showNav && <BottomNav active={screen.id} onNav={onNav} />}
          </div>
        </div>
      </div>

      {/* Screen label */}
      <div className="text-center">
        <span className="text-sm font-bold text-blue-950">{screen.label}</span>
      </div>

      {/* Screen navigation */}
      <div className="flex gap-2 flex-wrap justify-center max-w-sm">
        {screens.map((s, i) => (
          <button key={s.id} onClick={() => onNav(s.id)}
            className="px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all"
            style={s.id === screen.id
              ? { background: 'linear-gradient(135deg, #FDC400, #FF9500)', color: '#0A193C' }
              : { background: 'rgba(10,25,60,0.08)', color: '#0D3B82' }}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<string | null>(null);
  const [hoveredScreen, setHoveredScreen] = useState<string | null>(null);

  const currentScreen = screens.find(s => s.id === activeScreen);

  const handleNav = (id: string) => setActiveScreen(id);

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, #0A193C 0%, #0D2158 30%, #f0f4ff 60%, #fff8e0 100%)' }}>

      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #FDC400, transparent 70%)' }} />
        <div className="absolute bottom-[-50px] left-[-50px] w-[300px] h-[300px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #FDC400, transparent 70%)' }} />
        <div className="absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #0D3B82, transparent 70%)' }} />
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern id="appGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#appGrid)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Hero Header */}
        <div className="text-center pt-12 pb-8 px-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-[14px] flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #FDC400, #FF9500)', boxShadow: '0 8px 24px rgba(253,196,0,0.4)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="1.5" y="5" width="21" height="13" rx="2" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2"/>
                <line x1="1.5" y1="9.5" x2="22.5" y2="9.5" stroke="rgba(255,255,255,0.5)" strokeWidth="0.6"/>
                <line x1="1.5" y1="13.5" x2="22.5" y2="13.5" stroke="rgba(255,255,255,0.5)" strokeWidth="0.6"/>
                <line x1="9" y1="5" x2="9" y2="18" stroke="rgba(255,255,255,0.5)" strokeWidth="0.6"/>
                <line x1="15.5" y1="5" x2="15.5" y2="18" stroke="rgba(255,255,255,0.5)" strokeWidth="0.6"/>
              </svg>
            </div>
            <div className="text-left">
              <h1 className="text-xl font-bold text-white leading-tight">Alhafiz Brothers</h1>
              <p className="text-yellow-300/70 text-xs tracking-widest">SOLAR ENERGY SOLUTIONS</p>
            </div>
          </div>

          <div className="inline-block mb-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider"
              style={{ background: 'rgba(253,196,0,0.2)', border: '1px solid rgba(253,196,0,0.4)', color: '#FDC400' }}>
              ✦ PREMIUM APP MOODBOARD ✦ 14 SCREENS ✦ iPhone UI
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
            Premium Solar App
            <br />
            <span style={{ background: 'linear-gradient(135deg, #FDC400, #FF9500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              UI Moodboard
            </span>
          </h2>
          <p className="text-white/50 text-sm max-w-md mx-auto">
            Apple-inspired design system • Glassmorphism • White + Solar Yellow + Deep Blue
          </p>

          {/* Click instruction */}
          {!activeScreen && (
            <p className="text-yellow-300/60 text-xs mt-3 animate-pulse">
              ✦ Tap any screen to view full-size interactive preview
            </p>
          )}
        </div>

        {/* Single Screen Focus View */}
        {activeScreen && currentScreen && (
          <div className="flex justify-center px-4 pb-12">
            <SinglePhoneView
              screen={currentScreen}
              onBack={() => setActiveScreen(null)}
              onNav={handleNav}
            />
          </div>
        )}

        {/* Moodboard Grid */}
        {!activeScreen && (
          <>
            {/* Screens Grid */}
            <div className="max-w-[1400px] mx-auto px-4 pb-16">
              <div className="flex flex-wrap justify-center gap-6">
                {screens.map((screen) => (
                  <div
                    key={screen.id}
                    className="flex flex-col items-center gap-2 cursor-pointer"
                    onMouseEnter={() => setHoveredScreen(screen.id)}
                    onMouseLeave={() => setHoveredScreen(null)}
                    onClick={() => setActiveScreen(screen.id)}
                  >
                    {/* Screen label */}
                    <span className={`text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full transition-all ${
                      hoveredScreen === screen.id
                        ? 'text-blue-950'
                        : 'text-white/60'
                    }`}
                      style={hoveredScreen === screen.id ? { background: '#FDC400' } : {}}>
                      {screen.label}
                    </span>

                    {/* Phone mockup */}
                    <div
                      className="relative transition-all duration-300"
                      style={{
                        width: 180,
                        transform: hoveredScreen === screen.id ? 'scale(1.06) translateY(-8px)' : 'scale(1)',
                        filter: hoveredScreen === screen.id ? 'drop-shadow(0 20px 40px rgba(253,196,0,0.3))' : 'none',
                      }}
                    >
                      <div
                        className="relative rounded-[32px] overflow-hidden"
                        style={{
                          width: 180,
                          height: 370,
                          background: '#1a1a1a',
                          padding: '2px',
                          boxShadow: hoveredScreen === screen.id
                            ? '0 30px 60px rgba(10,25,60,0.5), 0 0 0 2px rgba(253,196,0,0.4)'
                            : '0 20px 40px rgba(10,25,60,0.4)',
                        }}
                      >
                        {/* Side buttons (mini) */}
                        <div className="absolute left-[-2px] top-[55px] w-[2px] h-5 bg-[#2a2a2a] rounded-l-sm" />
                        <div className="absolute left-[-2px] top-[82px] w-[2px] h-8 bg-[#2a2a2a] rounded-l-sm" />
                        <div className="absolute left-[-2px] top-[120px] w-[2px] h-8 bg-[#2a2a2a] rounded-l-sm" />
                        <div className="absolute right-[-2px] top-[82px] w-[2px] h-10 bg-[#2a2a2a] rounded-r-sm" />

                        <div className="relative rounded-[30px] overflow-hidden bg-black" style={{ height: 366 }}>
                          {/* Mini status bar */}
                          <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-4 pt-1.5"
                            style={{ height: 28 }}>
                            <span className="text-[7px] font-semibold text-white/90">9:41</span>
                            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-[56px] h-[16px] bg-black rounded-full" />
                            <svg viewBox="0 0 25 12" fill="white" width="16" height="8">
                              <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="white" strokeOpacity="0.35" fill="none"/>
                              <rect x="2" y="2" width="17" height="8" rx="2" fill="white"/>
                            </svg>
                          </div>

                          {/* Screen content scaled */}
                          <div
                            className="absolute origin-top-left"
                            style={{
                              transform: 'scale(0.643)',
                              width: 280,
                              height: 574,
                              top: 0,
                              left: 0,
                            }}
                          >
                            {screen.component}
                          </div>
                        </div>
                      </div>

                      {/* Hover overlay hint */}
                      {hoveredScreen === screen.id && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-[32px] pointer-events-none"
                          style={{ background: 'rgba(10,25,60,0.3)' }}>
                          <div className="glass rounded-xl px-3 py-2 text-center">
                            <span className="text-white text-[11px] font-bold block">Tap to View</span>
                            <span className="text-yellow-300 text-[9px]">Full Screen →</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design System Section */}
            <div className="max-w-4xl mx-auto px-4 pb-16">
              {/* Colors */}
              <div className="glass rounded-3xl p-6 card-shadow mb-6">
                <h3 className="text-blue-950 font-bold text-lg mb-4">🎨 Design System</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                  {[
                    { name: 'Solar Yellow', hex: '#FDC400', bg: '#FDC400', text: '#0A193C' },
                    { name: 'Solar Orange', hex: '#FF9500', bg: '#FF9500', text: '#0A193C' },
                    { name: 'Deep Blue', hex: '#0A193C', bg: '#0A193C', text: 'white' },
                    { name: 'Royal Blue', hex: '#0D3B82', bg: '#0D3B82', text: 'white' },
                    { name: 'Energy Green', hex: '#22c55e', bg: '#22c55e', text: 'white' },
                    { name: 'Glass White', hex: '#FFFFFF', bg: 'rgba(255,255,255,0.7)', text: '#0A193C', border: '1px solid rgba(0,0,0,0.1)' },
                    { name: 'Ice Blue', hex: '#f0f6ff', bg: '#f0f6ff', text: '#0A193C' },
                    { name: 'Dark Glass', hex: 'rgba(10,25,60,0.75)', bg: 'rgba(10,25,60,0.75)', text: 'white' },
                  ].map((c, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden shadow-sm">
                      <div className="h-12 w-full" style={{ background: c.bg, border: c.border }} />
                      <div className="bg-white px-2 py-1.5">
                        <p className="text-[10px] font-bold text-blue-950">{c.name}</p>
                        <p className="text-[9px] text-blue-900/50 font-mono">{c.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Typography */}
                <div className="border-t border-blue-100 pt-4 mb-4">
                  <p className="text-[11px] font-semibold text-blue-900/60 uppercase tracking-wider mb-3">Typography</p>
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-3">
                      <span className="text-[28px] font-bold text-blue-950">Display</span>
                      <span className="text-[11px] text-blue-900/40">28px / Bold / SF Pro Display</span>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[20px] font-bold text-blue-950">Heading</span>
                      <span className="text-[11px] text-blue-900/40">20px / Bold</span>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[14px] font-semibold text-blue-950">Subheading</span>
                      <span className="text-[11px] text-blue-900/40">14px / Semibold</span>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[12px] text-blue-900/70">Body Text</span>
                      <span className="text-[11px] text-blue-900/40">12px / Regular</span>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] text-blue-900/50 font-medium tracking-wider uppercase">Caption Label</span>
                      <span className="text-[11px] text-blue-900/40">10px / Medium / Tracked</span>
                    </div>
                  </div>
                </div>

                {/* Components showcase */}
                <div className="border-t border-blue-100 pt-4">
                  <p className="text-[11px] font-semibold text-blue-900/60 uppercase tracking-wider mb-3">Component Library</p>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-4 py-2 rounded-2xl font-bold text-[12px] text-blue-950"
                      style={{ background: 'linear-gradient(135deg, #FDC400, #FF9500)', boxShadow: '0 4px 12px rgba(253,196,0,0.4)' }}>
                      Primary CTA
                    </button>
                    <button className="px-4 py-2 rounded-2xl font-bold text-[12px] text-white"
                      style={{ background: 'linear-gradient(135deg, #0A193C, #0D3B82)', boxShadow: '0 4px 12px rgba(10,25,60,0.3)' }}>
                      Secondary
                    </button>
                    <button className="px-4 py-2 rounded-2xl font-semibold text-[12px] text-blue-950 glass"
                      style={{ border: '1px solid rgba(253,196,0,0.4)' }}>
                      Glass Button
                    </button>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-100">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-[10px] text-green-700 font-semibold">LIVE Status</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(253,196,0,0.15)', border: '1px solid rgba(253,196,0,0.3)' }}>
                      <span className="text-[10px] text-yellow-600 font-semibold">Solar Badge</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech stack note */}
              <div className="text-center">
                <p className="text-white/40 text-xs">
                  Built with React + TypeScript + Tailwind CSS + Recharts • Apple-inspired UI System
                </p>
                <p className="text-yellow-400/60 text-xs mt-1 font-semibold">
                  ☀️ Alhafiz Brothers — Powering Tomorrow, Today
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
