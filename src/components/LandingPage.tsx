import React, { useState } from "react";
import { 
  Camera, 
  Shield, 
  Database, 
  Sparkles, 
  Check, 
  ChevronRight, 
  AlertCircle, 
  RefreshCw, 
  Key, 
  HelpCircle, 
  ArrowRight, 
  Zap, 
  Globe, 
  Layers, 
  Users, 
  Laptop, 
  Play, 
  Star, 
  Lock, 
  Clock, 
  Sliders, 
  FileText, 
  Activity, 
  Sparkle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LandingPageProps {
  onEnterApp: (email: string, isRegistering?: boolean, prefilledStudioName?: string) => void;
  onQuickLogin: (email: string, role: string) => void;
}

export default function LandingPage({ onEnterApp, onQuickLogin }: LandingPageProps) {
  // viewMode: "landing" | "login_owner" | "login_super" | "register"
  const [viewMode, setViewMode] = useState<"landing" | "login_owner" | "login_super" | "register">("landing");
  
  const [studioName, setStudioName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Login forms state
  const [ownerEmailInput, setOwnerEmailInput] = useState("");
  const [superEmailInput, setSuperEmailInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginTab, setLoginTab] = useState<"owner" | "super">("owner");

  // FAQ state 
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleNavToLogin = (tab: "owner" | "super") => {
    setViewMode("landing");
    setLoginTab(tab);
    setLoginError("");
    setTimeout(() => {
      const el = document.getElementById("landing-login-console");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 120);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studioName || !adminEmail) return;
    setIsSubmitted(true);
    setTimeout(() => {
      onEnterApp(adminEmail, true, studioName);
    }, 1800);
  };

  const handleOwnerLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerEmailInput) return;
    onEnterApp(ownerEmailInput, false);
  };

  const handleSuperLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!superEmailInput) return;
    
    // Validate Super Admin email
    if (superEmailInput.trim().toLowerCase() !== "poojithareddypoojitha475@gmail.com") {
      setLoginError("Access Restricted: This operator panel is designated exclusively to poojithareddypoojitha475@gmail.com.");
      return;
    }
    setLoginError("");
    onEnterApp(superEmailInput.trim().toLowerCase(), false);
  };

  const faqs = [
    {
      q: "Does SnapveX support real-time cloud sync with my existing storage?",
      a: "Absolutely. SnapveX is engineered with deep API connectors. When your Studio Admin triggers a sync or approves a quote, the platform communicates directly with your Google Drive or OneDrive buckets. It spawns the custom folder hierarchies (e.g., 'RAW Photos', 'Client Selection') instantly so crew members can upload directly from their native devices."
    },
    {
      q: "How does the built-in AI Scanner workflow work?",
      a: "Any logged-in Editor or Owner can trigger the 'AI Scan' tool inside active media folders. The neural scanning simulation processes files, flagging blurred raw focus problems, bundling identical raw duplicates, detecting face segments, and generating high-contrast quality indexes to help you find your best shots faster."
    },
    {
      q: "Can clients pick their photos without setting up an account?",
      a: "Yes! Clients receive an obfuscated smart link directly to their private proofing gallery. They can flag favorites, see retouched updates, and sign off on completed layouts instantly without complex logging forms. This gives them a seamless experience while keeping your back-of-the-house CRM safe."
    },
    {
      q: "Who is designated as the master super coordinator?",
      a: "The email address poojithareddypoojitha475@gmail.com is hard-set as the overall platform Super Operator. This account can inspect active registered studios, resolve pending crew storage connect requests, review platform audit logs, and address operational tickets."
    }
  ];

  return (
    <div id="landing-page" className="min-h-screen bg-[#030014] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-hidden pb-12">
      
      {/* Premium Glassmorphism Ambient Backdrop & Floating Glowing Spheres */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Dynamic smooth atmospheric gradients transitioning from sky blue, electric blue, deep violet, and soft pink */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#030014]" />
        
        {/* Sky-blue & Electric-blue ambient light glow core */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.18)_0%,rgba(37,99,235,0.08)_50%,transparent_100%)] blur-[90px] opacity-90" />
        
        {/* Deep Violet spotlight */}
        <div className="absolute top-[25%] right-[-10%] w-[65%] h-[65%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.14)_0%,rgba(79,70,229,0.04)_60%,transparent_100%)] blur-[110px]" />
        
        {/* Elegant Soft Pink center accent */}
        <div className="absolute bottom-[-5%] left-[15%] w-[55%] h-[55%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.11)_0%,rgba(139,92,246,0.03)_60%,transparent_100%)] blur-[95px]" />

        {/* Floating realistic glass spheres with custom internal gradients and reflections */}
        
        {/* Sphere 1: Top Right - Blue/Cyan */}
        <div className="absolute top-[14%] right-[12%] w-32 h-32 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(255,255,255,0.18),rgba(56,189,248,0.08),rgba(3,0,20,0.88))] border border-white/20 shadow-[inset_0_4px_12px_rgba(255,255,255,0.30),0_20px_45px_rgba(0,0,0,0.45)] backdrop-blur-[6px] animate-sphere-1 pointer-events-none" />
        
        {/* Sphere 2: Mid Left - Purple/Pink */}
        <div className="absolute top-[48%] left-[4%] w-44 h-44 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.14),rgba(139,92,246,0.07),rgba(3,0,20,0.85))] border border-white/15 shadow-[inset_0_5px_15px_rgba(255,255,255,0.25),0_30px_50px_rgba(0,0,0,0.35)] backdrop-blur-[5px] animate-sphere-2 pointer-events-none" />
        
        {/* Sphere 3: Bottom Right - Soft Pink */}
        <div className="absolute bottom-[12%] right-[6%] w-24 h-24 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.16),rgba(244,114,182,0.08),rgba(3,0,20,0.85))] border border-white/20 shadow-[inset_0_3px_10px_rgba(255,255,255,0.25),0_15px_30px_rgba(0,0,0,0.4)] backdrop-blur-[4px] animate-sphere-3 pointer-events-none" />

        {/* Soft elegant noise pattern overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.14] mix-blend-overlay pointer-events-none">
          <filter id="cosmic-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.25 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cosmic-grain)" />
        </svg>

        {/* Structural responsive grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_at_center,black_75%,transparent_100%)]" />

        {/* Clean top divider accent */}
        <div className="absolute top-[80px] left-0 right-0 h-[1.5px] bg-white/[0.04]" />
      </div>

      {/* Top Banner Status Node */}
      <div className="relative z-10 border-b border-white/[0.06] bg-black/25 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between text-[10px] font-mono tracking-[0.25em] text-cyan-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
            <span>SNAPVEX STELLAR ENGINE // ONLINE ACCESS PORTAL</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-slate-400 font-light">
            <span>RELEASE V3.0 [GLASSMORPHISM]</span>
            <span className="w-[1px] h-3 bg-white/10" />
            <span>HYBRID CLOUD INTERNALS SECURED</span>
          </div>
          <div className="font-bold text-pink-400 tracking-[0.25em] glow-text-pink">SECURE AUTH</div>
        </div>
      </div>

      {/* Main Header / Navigation bar */}
      <nav className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
        <div 
          className="flex items-center gap-2.5 cursor-pointer group" 
          onClick={() => { setViewMode("landing"); }}
        >
          <div className="w-10 h-10 border border-white/15 flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:border-cyan-400 transition-all duration-300 rounded-xl">
            <Camera className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-[0.12em] text-white">
              SNAPVE<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">X</span><span className="text-[10px] text-pink-400 align-super font-mono font-bold">®</span>
            </span>
            <span className="text-[8px] font-mono tracking-[0.3em] text-slate-400 uppercase">studio engines</span>
          </div>
        </div>
        
        {viewMode === "landing" && (
          <div className="hidden lg:flex items-center gap-8 text-[10px] font-mono tracking-[0.2em] text-slate-300 hover:text-white uppercase select-none">
            <a href="#leads-crm" className="hover:text-cyan-400 transition-colors py-1">CRM Core</a>
            <a href="#faq" className="hover:text-pink-400 transition-colors py-1">FAQ Node</a>
          </div>
        )}

        <div className="flex items-center gap-3">
          {viewMode !== "landing" ? (
            <button 
              onClick={() => { setViewMode("landing"); setLoginError(""); }}
              className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white hover:text-cyan-400 transition-all duration-300 px-5 py-2.5 border border-white/15 rounded-xl bg-white/5 backdrop-blur-md"
            >
              ← System Home
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleNavToLogin("owner")}
                className="text-[9.5px] font-bold font-mono uppercase tracking-[0.2em] text-slate-350 hover:text-cyan-300 transition-colors px-3 py-2 cursor-pointer"
              >
                Owner Login
              </button>
              
              <button 
                onClick={() => handleNavToLogin("super")}
                className="text-[9.5px] font-bold font-mono uppercase tracking-[0.2em] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-slate-300 hover:text-pink-400 transition-all flex items-center gap-1.5 cursor-pointer px-4 py-2.5 rounded-xl backdrop-blur-md"
              >
                <Shield className="w-3.5 h-3.5 text-pink-400" /> OPERATOR
              </button>

              <button 
                onClick={() => setViewMode("register")}
                className="text-[9.5px] font-bold font-mono uppercase tracking-[0.22em] bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-white px-5 py-2.5 transition-all duration-300 cursor-pointer rounded-xl flex items-center gap-1.5 shadow-[0_0_20px_rgba(58,191,248,0.3)] hover:shadow-[0_0_25px_rgba(58,191,248,0.45)]"
              >
                DEPLOY STUDIO <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content Areas */}
      {viewMode === "landing" ? (
        <>
          {/* Aesthetic display Hero */}
          <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-16 md:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Big premium typography */}
              <div className="lg:col-span-7 space-y-8 text-left pt-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-xl text-[9px] font-mono uppercase tracking-[0.25em] text-cyan-300 backdrop-blur-md">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                  HYBRID PORTALS FOR HIGH-END MEDIA WEBSITES
                </div>

                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-medium tracking-wide leading-tight text-white uppercase">
                    Unified Media<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 relative pb-1">
                      STATIONS
                    </span>
                  </h1>
                  <p className="text-[13px] text-slate-300 leading-relaxed font-light max-w-2xl font-sans pt-2">
                    Stop swapping between WhatsApp chat trails, billing templates, drive links, and delivery modules. 
                    SnapveX bridges **Client Acquisition channels**, **Assigned Shoot rosters**, **Diagnostic post-production files scanning**, and **White-label Favorite Selection lists** under a singular responsive environment.
                  </p>
                </div>

                {/* white block CTA and auxiliary detail */}
                <div className="pt-4 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                  <button
                    onClick={() => {
                      const el = document.getElementById("landing-login-console");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className="bg-white/10 hover:bg-white/15 border border-white/15 hover:border-cyan-400/40 text-white font-display font-bold text-xs uppercase tracking-[0.18em] p-5 rounded-2xl flex items-center justify-between gap-8 w-full sm:w-[290px] text-left transition-all duration-300 shadow-2xl group cursor-pointer backdrop-blur-md"
                  >
                    <span>Connect Live Portals</span>
                    <div className="w-6 h-6 bg-cyan-400 text-slate-950 flex items-center justify-center rounded-lg group-hover:translate-x-1.5 transition-transform shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                      <ArrowRight className="w-3.5 h-3.5 text-slate-950 font-bold" />
                    </div>
                  </button>

                  <div className="text-left py-1.5 sm:pl-4 sm:border-l border-white/10 font-mono text-[10px] tracking-widest text-slate-350 space-y-1">
                    <div className="flex items-center gap-1.5 text-cyan-400">⚡ 2-Way GDrive Synchronicity</div>
                    <div className="flex items-center gap-1.5 text-pink-400">⚡ Automated Proofing Alerts</div>
                  </div>
                </div>

                {/* Mockup details summary count */}
                <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/[0.05] max-w-md font-mono">
                  <div>
                    <span className="block text-2xl font-bold text-cyan-400 tracking-widest">100%</span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest">storage control</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-purple-400 tracking-widest">&lt;1.8s</span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest">telemetry response</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-pink-400 tracking-widest">5 Roles</span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest">integrated nodes</span>
                  </div>
                </div>

              </div>

              {/* Right Column: Secure Portal Gateway Form */}
              <div className="lg:col-span-5 relative mt-6 lg:mt-0 z-20 w-full">
                <div className="absolute right-[-10%] bottom-[-20px] text-[18vw] lg:text-[14vw] font-black tracking-tighter text-white/[0.008] pointer-events-none select-none uppercase z-0 font-sans">
                  SNAPVEX
                </div>

                <div id="landing-login-console" className="relative group w-full z-10">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-3xl opacity-20 blur-2xl pointer-events-none" />
                  
                  <div className="relative bg-slate-950/40 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 rounded-2xl space-y-6 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
                    <div className="absolute top-0 right-4 w-16 h-[3px] bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full" />
                    
                    {/* Status telemetry header elements inside */}
                    <div className="space-y-3 text-left">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-cyan-400 bg-white/5 backdrop-blur-sm">
                          <Layers className="w-4 h-4 text-cyan-400" />
                        </div>
                        <span className="text-[9px] uppercase font-mono tracking-[0.2em] text-cyan-300 font-extrabold">GATEWAY ACCESS</span>
                      </div>
                      
                      <h4 className="text-xl font-display font-semibold text-white uppercase tracking-[0.1em]">
                        SECURE LOG IN
                      </h4>
                      <p className="text-slate-350 text-xs font-light leading-relaxed">
                        To sign in with live pre-configured accounts, pick one from the bypass tool inside the browser portal.
                      </p>

                      <div className="p-3 bg-black/40 border border-white/5 text-[9.5px] text-sky-200 leading-normal font-light rounded-xl font-mono">
                        🔑 <span className="text-white font-bold select-all">poojithareddypoojitha475@gmail.com</span> is pre-authorized to bypass OTP for super operator dashboards.
                      </div>
                    </div>

                    {/* Form block */}
                    <div className="space-y-4 text-left">
                      {/* Active forms tabs */}
                      <div className="grid grid-cols-2 gap-2 bg-black/30 p-1 border border-white/10 rounded-xl">
                        <button
                          type="button"
                          onClick={() => { setLoginTab("owner"); setLoginError(""); }}
                          className={`py-2 px-3 text-[9px] font-bold font-mono uppercase tracking-widest rounded-lg transition-all cursor-pointer ${
                            loginTab === "owner"
                              ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-extrabold shadow-md shadow-cyan-500/25"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          STUDIO OWNER
                        </button>
                        <button
                          type="button"
                          onClick={() => { setLoginTab("super"); setLoginError(""); }}
                          className={`py-2 px-3 text-[9px] font-bold font-mono uppercase tracking-widest rounded-lg transition-all cursor-pointer ${
                            loginTab === "super"
                              ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white font-extrabold shadow-md shadow-pink-500/25"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          SUPER OPERATOR
                        </button>
                      </div>

                      {loginTab === "owner" ? (
                        <form onSubmit={handleOwnerLoginSubmit} className="space-y-3 font-sans">
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">Studio Owner Email</label>
                            <input
                              type="email"
                              required
                              value={ownerEmailInput}
                              onChange={(e) => setOwnerEmailInput(e.target.value)}
                              placeholder="owner@royalweddings.com"
                              className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 font-mono"
                            />
                          </div>
                          <button
                            type="submit"
                            className="w-full py-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-white font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(58,191,248,0.25)] mt-2"
                          >
                            Send Secure Owner OTP →
                          </button>
                        </form>
                      ) : (
                        <form onSubmit={handleSuperLoginSubmit} className="space-y-3 font-sans">
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">Super Operator Email</label>
                            <input
                              type="email"
                              required
                              value={superEmailInput}
                              onChange={(e) => { setSuperEmailInput(e.target.value); if (loginError) setLoginError(""); }}
                              placeholder="poojithareddypoojitha475@gmail.com"
                              className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-pink-400 font-mono"
                            />
                          </div>
                          {loginError && (
                            <p className="text-[10px] text-red-400 font-bold font-mono leading-normal">{loginError}</p>
                          )}
                          <button
                            type="submit"
                            className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-450 hover:to-purple-550 text-white font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(236,72,153,0.25)] mt-2"
                          >
                            Verify Operator Token →
                          </button>
                        </form>
                      )}
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* CRM Core module highlight: Leads, quotes, team staffing */}
          <section id="leads-crm" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06] bg-slate-950/20 rounded-3xl backdrop-blur-md">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-cyan-400 font-bold block">OPERATIONAL HUB</span>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-white uppercase tracking-[0.1em]">
                PHOTOGRAPHY CRM ENGINE
              </h2>
              <p className="text-slate-300 text-xs font-light leading-relaxed max-w-xl mx-auto">
                No more paper contracts or lost client notes. Control incoming creative queries, assign staff, and coordinate quotes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Pillar 1 */}
              <div className="bg-white/[0.02] p-8 border border-white/10 text-left space-y-4 rounded-2xl glass-card-hover transition-all duration-300">
                <div className="w-12 h-12 rounded-xl border border-white/10 text-cyan-400 flex items-center justify-center bg-white/5 backdrop-blur-sm shadow-[0_0_15px_rgba(34,211,238,0.15)]">
                  <Sliders className="w-5 h-5 text-cyan-400" />
                </div>
                <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider">1. Dynamic Deal Stages</h4>
                <p className="text-[11.5px] text-slate-350 leading-relaxed font-light">
                  Track couples from first touch. Move leads effortlessly between stages: **New Lead, Follow Up, Interested, Quotation Sent, Booked, or Lost** to protect your cash flow.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="bg-white/[0.02] p-8 border border-white/10 text-left space-y-4 rounded-2xl glass-card-hover transition-all duration-300">
                <div className="w-12 h-12 rounded-xl border border-white/10 text-violet-400 flex items-center justify-center bg-white/5 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.15)]">
                  <FileText className="w-5 h-5 text-purple-400" />
                </div>
                <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider">2. Detailed Proposals</h4>
                <p className="text-[11.5px] text-slate-350 leading-relaxed font-light">
                  Build custom price estimates specifying photographer headcount, coverage hours, same-day highlight movie edits, and album deliverables with automated discounts.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="bg-white/[0.02] p-8 border border-white/10 text-left space-y-4 rounded-2xl glass-card-hover transition-all duration-300">
                <div className="w-12 h-12 rounded-xl border border-white/10 text-pink-400 flex items-center justify-center bg-white/5 backdrop-blur-sm shadow-[0_0_15px_rgba(244,114,182,0.15)]">
                  <Users className="w-5 h-5 text-pink-400" />
                </div>
                <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider">3. Crew Staff Schedulers</h4>
                <p className="text-[11.5px] text-slate-350 leading-relaxed font-light">
                  Select and allocate chief photographers, retouchers, and album designers to scheduled shoots based on availability, with dedicated security clearance tiers.
                </p>
              </div>

            </div>
          </section>

          {/* Secure FAQ System */}
          <section id="faq" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]">
            <div className="text-center space-y-4 mb-16">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-cyan-400 font-bold block">PLATFORM MECHANICS</span>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-white uppercase tracking-[0.1em]">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((f, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div key={idx} className="bg-white/[0.02] border border-white/10 opacity-95 hover:bg-white/[0.03] transition-all duration-300 rounded-2xl overflow-hidden text-left">
                    <button
                      type="button"
                      onClick={() => setExpandedFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between text-xs sm:text-xs font-bold uppercase tracking-wider text-white hover:text-cyan-400 transition-colors"
                    >
                      <span className="pr-4">{f.q}</span>
                      <div className={`w-8 h-8 rounded-xl border border-white/10 flex items-center justify-center text-xs transition-all ${isOpen ? "rotate-90 border-cyan-400 text-cyan-400 bg-cyan-400/5" : "text-white bg-white/5"}`}>
                        {isOpen ? "−" : "＋"}
                      </div>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="border-t border-white/[0.05]"
                        >
                          <p className="p-5 text-xs text-slate-300 leading-relaxed font-light font-sans bg-black/25">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Clean minimal footer */}
          <footer className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 border-t border-white/[0.03] text-center text-slate-500 text-[10px] font-mono tracking-wider">
            <p className="mb-2">SnapveX is a modern hybrid photo agency manager designed for 2026 digital workflow environments.</p>
            <p>© 2026 SnapveX Technologies. All rights reserved. Platform licensed in digital sandbox.</p>
          </footer>
        </>
      ) : viewMode === "register" ? (
        /* Register Contact Form Panel */
        <div className="relative z-10 max-w-xl mx-auto px-4 py-24 sm:py-32">
          
          <div className="bg-slate-950/45 backdrop-blur-2xl border border-white/15 p-8 sm:p-10 rounded-2xl space-y-6 relative text-left shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full" />
            
            <div className="space-y-2 text-center">
              <span className="text-[10px] uppercase font-mono tracking-[0.22em] text-cyan-400 font-bold block">LAUNCH OPERATIONS</span>
              <h3 className="text-xl font-display font-semibold text-white uppercase tracking-[0.1em] text-center">
                PROVISION STUDIO INSTANCE
              </h3>
              <p className="text-slate-350 text-xs font-light leading-relaxed text-center">
                Configure your studio name to register a localized platform profile with dual-cloud simulation.
              </p>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4 font-sans">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-[0.15em] text-slate-400 font-bold block">
                  Studio/Agency Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Vintage Reels Inc"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-[0.15em] text-slate-400 font-bold block">
                  Super Owner Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="owner@vintagereels.in"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full bg-black/45 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-white font-bold text-xs uppercase tracking-[0.15em] rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(58,191,248,0.25)]"
                >
                  {isSubmitted ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      PROVISIONING SECURE NODE...
                    </>
                  ) : (
                    <>
                      INITIALIZE STUDIO INSTANCE <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="pt-2 text-center">
              <button 
                type="button"
                onClick={() => setViewMode("landing")}
                className="text-[10px] font-mono font-bold text-slate-300 hover:text-cyan-400 transition-colors"
              >
                ← CANCEL ACTION AND RETURN
              </button>
            </div>

          </div>
        </div>
      ) : null}

    </div>
  );
}
