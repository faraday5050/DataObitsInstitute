import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../../lib/api";
import {
  ArrowRight, Eye, EyeOff, GraduationCap, ArrowLeft,
  BarChart3, Code2, Trophy, Rocket, Database, TrendingUp
} from "lucide-react";

export default function Auth() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoginRoute = location.pathname === '/login';

  const [isSignUp, setIsSignUp] = useState(!isLoginRoute);

  // Changed loginData to use email instead of username
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    username: "",
    full_name: "",
    email: "",
    password: ""
  });
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showRegPass, setShowRegPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  useEffect(() => {
    setIsSignUp(!isLoginRoute);
  }, [isLoginRoute]);

  const togglePanel = (signup: boolean) => {
    setIsSignUp(signup);
    navigate(signup ? '/register' : '/login');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login/', loginData);
      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('refresh_token', res.data.refresh);
      navigate('/app/dashboard');
    } catch (err) {
      alert("Invalid email or password");
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      await api.post('/auth/register/', registerData);
      alert("Account created! We've sent a verification link to your email. Sign in to continue, then verify to unlock all features.");
      togglePanel(false);
    } catch (err: any) {
      console.error("REGISTER ERROR:", err.response?.data);
      alert(JSON.stringify(err.response?.data || "Unknown Error"));
    }
  };

  // --- REUSABLE NAVY PROMO PANEL CONTENT ---
  const NavyPanelContent = () => (
    <div className="relative w-full h-full flex flex-col justify-between p-8 md:p-10 text-white overflow-hidden select-none">
      {/* Ambient glow orbs */}
      <div className="glow-orb glow-orb-1"></div>
      <div className="glow-orb glow-orb-2"></div>
      <div className="glow-orb glow-orb-3"></div>

      {/* Soft radial spotlight */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* 1. TOP EYEBROW */}
      <div className="relative z-10 text-center">
        <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-200/80">
          LEARN • PRACTICE • ACHIEVE
        </p>
      </div>

      {/* 2–4. MAIN CONTENT */}
      <div className="relative z-10 my-4">
        <div className="max-w-[280px] xl:max-w-[320px]">
          <h2 className="text-3xl xl:text-[34px] font-extrabold leading-[1.12] tracking-tight mb-3">
            <span className="text-white block">Build Skills.</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue block">
              Unlock Opportunities.
            </span>
          </h2>
          <p className="text-brand-pale text-xs xl:text-sm leading-relaxed">
            Your hub for Data Analytics, Data Science and Machine Learning.
          </p>
        </div>

        {/* Feature list + Laptop composition */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-5 items-center">
          {/* LEFT: 4 Feature Highlights */}
          <div className="sm:col-span-6 space-y-2.5 relative z-20">
            {[
              { icon: <BarChart3 size={14} />, label: "Expert-Led Courses" },
              { icon: <Code2 size={14} />, label: "Hands-On Practice" },
              { icon: <Trophy size={14} />, label: "Certifications" },
              { icon: <Rocket size={14} />, label: "Real-World Projects" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-brand-blue/30 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(48,72,245,0.45)] shrink-0">
                  {item.icon}
                </div>
                <span className="text-[11px] xl:text-xs font-semibold text-white/95 leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* RIGHT: Laptop + Floating Tiles + Orbital Ring */}
          <div className="sm:col-span-6 relative h-40 xl:h-44 flex items-center justify-center">
            {/* Orbital Ring (behind) */}
            <div className="absolute w-[115%] h-24 border-2 border-cyan-400/50 rounded-[50%] -rotate-12 blur-[0.5px] shadow-[0_0_18px_rgba(34,211,238,0.45)]"></div>

            {/* Floating Glass Tile 1: Database */}
            <div className="absolute -top-1 left-2 z-30 p-1.5 rounded-lg bg-white/10 border border-cyan-300/40 backdrop-blur-md shadow-[0_0_15px_rgba(34,211,238,0.35)] animate-float-slow">
              <Database size={13} className="text-cyan-300" />
            </div>

            {/* Floating Glass Tile 2: TrendingUp */}
            <div className="absolute top-3 right-0 z-30 p-1.5 rounded-lg bg-white/10 border border-brand-blue/50 backdrop-blur-md shadow-[0_0_15px_rgba(48,72,245,0.45)] animate-float" style={{ animationDelay: "1.5s" }}>
              <TrendingUp size={13} className="text-blue-300" />
            </div>

            {/* 3D Styled Laptop SVG */}
            <div className="relative z-20 w-full max-w-[185px] drop-shadow-[0_12px_25px_rgba(0,0,0,0.55)]">
              <svg viewBox="0 0 240 155" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                <defs>
                  <linearGradient id="lidGrad" x1="0" y1="0" x2="240" y2="130" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#94A3B8" />
                    <stop offset="45%" stopColor="#CBD5E1" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                  <linearGradient id="baseGrad" x1="20" y1="125" x2="220" y2="152" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#64748B" />
                    <stop offset="50%" stopColor="#94A3B8" />
                    <stop offset="100%" stopColor="#334155" />
                  </linearGradient>
                  <linearGradient id="screenBg" x1="0" y1="0" x2="200" y2="120" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0B1739" />
                    <stop offset="100%" stopColor="#172D66" />
                  </linearGradient>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#3048F5" />
                  </linearGradient>
                </defs>

                {/* Screen outer bezel (3/4 perspective) */}
                <path d="M38 18 L196 10 L212 102 L24 114 Z" fill="url(#lidGrad)" />
                {/* Dark display */}
                <path d="M44 24 L190 17 L204 96 L32 107 Z" fill="url(#screenBg)" />
                {/* Thin cyan inner glow */}
                <path d="M44 24 L190 17 L204 96 L32 107 Z" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="1" />

                {/* Dashboard Bars */}
                <rect x="48" y="76" width="8" height="18" rx="1.5" fill="url(#barGrad)" transform="skewY(-4)" />
                <rect x="60" y="68" width="8" height="26" rx="1.5" fill="url(#barGrad)" transform="skewY(-4)" />
                <rect x="72" y="58" width="8" height="36" rx="1.5" fill="url(#barGrad)" transform="skewY(-4)" />
                <rect x="84" y="50" width="8" height="44" rx="1.5" fill="url(#barGrad)" transform="skewY(-4)" />

                {/* Rising Line Graph */}
                <polyline points="104,82 118,72 132,76 148,58 164,62 180,42" fill="none" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="180" cy="42" r="2.5" fill="#22D3EE" />

                {/* Pie / Donut chart */}
                <circle cx="170" cy="80" r="11" stroke="#3048F5" strokeWidth="3.5" strokeDasharray="45 25" fill="none" />
                <circle cx="170" cy="80" r="11" stroke="#22D3EE" strokeWidth="3.5" strokeDasharray="18 50" strokeDashoffset="-45" fill="none" />

                {/* Dashboard header dots */}
                <circle cx="52" cy="34" r="2" fill="#22D3EE" />
                <circle cx="60" cy="34" r="2" fill="#3048F5" />
                <circle cx="68" cy="34" r="2" fill="#475569" />

                {/* Laptop base / keyboard deck */}
                <path d="M16 120 L220 111 L232 129 L208 144 L22 149 L6 134 Z" fill="url(#baseGrad)" />
                <path d="M32 122 L204 115 L214 128 L34 135 Z" fill="#1E293B" opacity="0.7" />
                {/* Soft cyan edge highlight */}
                <path d="M22 149 L208 144" stroke="#22D3EE" strokeOpacity="0.5" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Orbital Ring (front segment) */}
            <div className="absolute w-[115%] h-24 border-2 border-cyan-300/70 rounded-[50%] -rotate-12 border-t-transparent border-r-transparent pointer-events-none z-30 shadow-[0_0_15px_rgba(34,211,238,0.35)]"></div>
          </div>
        </div>
      </div>

      {/* 8. BOTTOM COMMUNITY BANNER */}
      <div className="relative z-10 rounded-2xl bg-gradient-to-r from-brand-blue/30 via-brand-blue/20 to-cyan-400/15 border border-cyan-300/30 backdrop-blur-md p-3.5 flex items-center justify-between gap-3 shadow-[0_0_25px_rgba(48,72,245,0.2)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-cyan-400/20 border border-cyan-300/50 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.45)] shrink-0">
            <GraduationCap size={18} />
          </div>
          <p className="text-[11px] xl:text-xs font-semibold text-white/95 leading-snug">
            Join a growing community <br className="hidden sm:block" />
            of future-ready data professionals.
          </p>
        </div>
        <button
          onClick={() => togglePanel(!isSignUp)}
          aria-label="Switch authentication mode"
          className="w-8 h-8 rounded-full bg-brand-blue hover:bg-cyan-400 hover:text-brand-navy text-white flex items-center justify-center shadow-[0_0_15px_rgba(48,72,245,0.6)] transition-colors shrink-0"
        >
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-bg via-white to-brand-pale flex items-center justify-center p-4 lg:p-0 font-sans relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[10%] w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[40%] right-[30%] w-40 h-40 bg-purple-400/10 rounded-full blur-2xl animate-pulse-slow"></div>
        <div className="absolute bottom-[10%] left-[30%] w-48 h-48 bg-brand-gold/10 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-brand-border z-40 flex shadow-sm">
        <button
          onClick={() => togglePanel(false)}
          className={`flex-1 py-4 text-sm font-bold transition-colors ${!isSignUp ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-brand-muted'}`}
        >
          Sign In
        </button>
        <button
          onClick={() => togglePanel(true)}
          className={`flex-1 py-4 text-sm font-bold transition-colors ${isSignUp ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-brand-muted'}`}
        >
          Register
        </button>
      </div>

      {/* ===== AUTH CARD WITH ANIMATED ELECTRIC-BLUE PERIMETER ===== */}
      <div className="auth-perimeter-wrap relative w-full max-w-[1100px] min-h-[650px] mt-16 lg:mt-0 z-10">
        {/* Travelling electric-blue perimeter glow */}
        <div className="auth-perimeter-glow" aria-hidden="true"></div>

        <div className="relative w-full h-full min-h-[650px] bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden flex">

          {/* ================= LEFT SIDE (LOGIN) ================= */}
          <div className={`w-full lg:w-1/2 relative z-10 ${isSignUp ? 'hidden lg:block' : 'block'}`}>

            <div className={`absolute inset-0 flex flex-col items-center justify-center p-6 lg:p-12 transition-all duration-700 ease-in-out z-20
              ${isSignUp ? 'opacity-0 pointer-events-none -translate-x-20' : 'opacity-100 pointer-events-auto translate-x-0'}`}>
              <div className="w-full max-w-md">
                <div className="mb-8 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 lg:hidden">
                    <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
                    <span className="text-base font-bold text-brand-navy">Data Obits Institute</span>
                  </div>
                  <h1 className="text-3xl font-bold text-brand-navy mb-2">Welcome Back</h1>
                  <p className="text-brand-muted text-sm">Please enter your details to sign in.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Email Address</label>
                    <input type="email" className="input-field py-3" placeholder="you@example.com"
                      value={loginData.email} onChange={e => setLoginData({ ...loginData, email: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Password</label>
                    <div className="relative">
                      <input type={showLoginPass ? "text" : "password"} className="input-field py-3 pr-10" placeholder="••••••••"
                        value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })} required />
                      <button type="button" onClick={() => setShowLoginPass(!showLoginPass)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-brand-muted hover:text-brand-navy">
                        {showLoginPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-brand-text">
                      <input type="checkbox" className="rounded border-brand-border text-brand-blue focus:ring-brand-blue" /> Remember me
                    </label>
                    <Link to="/forgot-password" className="font-medium text-brand-blue hover:underline">Forgot password?</Link>
                  </div>
                  <button type="submit" className="btn-primary w-full py-3.5 flex justify-center items-center gap-2 text-base shadow-lg shadow-brand-blue/20">
                    Sign In <ArrowRight size={18} />
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-blue transition-colors">
                    <ArrowLeft size={16} /> Back to Home
                  </Link>
                </div>

                <p className="text-center lg:hidden text-sm text-brand-muted mt-4">
                  Don't have an account?{" "}
                  <button onClick={() => togglePanel(true)} className="text-brand-blue font-bold">Register</button>
                </p>
              </div>
            </div>

            <div className={`hidden lg:block absolute inset-0 bg-brand-deepNavy transition-all duration-700 ease-in-out z-30
              ${isSignUp ? 'translate-x-0' : '-translate-x-full'}`}>
              <NavyPanelContent />
            </div>
          </div>

          {/* ================= RIGHT SIDE (REGISTER) ================= */}
          <div className={`w-full lg:w-1/2 relative z-10 ${!isSignUp ? 'hidden lg:block' : 'block'}`}>

            <div className={`absolute inset-0 flex flex-col items-center justify-center p-6 lg:p-12 transition-all duration-700 ease-in-out z-20
              ${isSignUp ? 'opacity-100 pointer-events-auto translate-x-0' : 'opacity-0 pointer-events-none translate-x-20'}`}>
              <div className="w-full max-w-md">

                <div className="mb-8 text-center lg:text-left mt-12 lg:mt-0">
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 lg:hidden">
                    <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
                    <span className="text-base font-bold text-brand-navy">Data Obits Institute</span>
                  </div>
                  <h1 className="text-3xl font-bold text-brand-navy mb-2">Create Account</h1>
                  <p className="text-brand-muted text-sm">Join thousands of learners today.</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Full Name</label>
                    <input type="text" className="input-field py-3" placeholder="e.g. Michael Faraday"
                      onChange={e => setRegisterData({ ...registerData, full_name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Username</label>
                    <input type="text" className="input-field py-3" placeholder="Choose a unique username"
                      onChange={e => setRegisterData({ ...registerData, username: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Email Address</label>
                    <input type="email" className="input-field py-3" placeholder="you@example.com"
                      onChange={e => setRegisterData({ ...registerData, email: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Password</label>
                    <div className="relative">
                      <input type={showRegPass ? "text" : "password"} className="input-field py-3 pr-10" placeholder="Create a strong password"
                        onChange={e => setRegisterData({ ...registerData, password: e.target.value })} required />
                      <button type="button" onClick={() => setShowRegPass(!showRegPass)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-brand-muted hover:text-brand-navy">
                        {showRegPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Confirm Password</label>
                    <div className="relative">
                      <input type={showConfirmPass ? "text" : "password"} className="input-field py-3 pr-10" placeholder="Confirm your password"
                        onChange={e => setConfirmPassword(e.target.value)} required />
                      <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-brand-muted hover:text-brand-navy">
                        {showConfirmPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full py-3.5 flex justify-center items-center gap-2 text-base shadow-lg shadow-brand-blue/20 mt-4">
                    Sign Up <ArrowRight size={18} />
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-blue transition-colors">
                    <ArrowLeft size={16} /> Back to Home
                  </Link>
                </div>

                <p className="text-center lg:hidden text-sm text-brand-muted mt-4 mb-8">
                  Already have an account?{" "}
                  <button onClick={() => togglePanel(false)} className="text-brand-blue font-bold">Sign In</button>
                </p>
              </div>
            </div>

            <div className={`hidden lg:block absolute inset-0 bg-brand-deepNavy transition-all duration-700 ease-in-out z-30
              ${isSignUp ? 'translate-x-full' : 'translate-x-0'}`}>
              <NavyPanelContent />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
