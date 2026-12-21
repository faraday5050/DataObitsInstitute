import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../../lib/api";
import {
  ArrowRight, Eye, EyeOff, GraduationCap, ArrowLeft,
  BarChart3, Code2, Trophy, Rocket, Database, TrendingUp,
  Mail, Lock
} from "lucide-react";

export default function Auth() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoginRoute = location.pathname === '/login';

  const [isSignUp, setIsSignUp] = useState(!isLoginRoute);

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

  // ================= REALISTIC 3D LAPTOP + DASHBOARD SVG =================
  const RealisticLaptop = () => (
    <div className="relative z-20 w-full max-w-[240px] mx-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]">
      <svg viewBox="0 0 320 210" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <defs>
          <linearGradient id="lidMetal" x1="30" y1="10" x2="290" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="35%" stopColor="#94A3B8" />
            <stop offset="70%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="baseMetal" x1="20" y1="160" x2="300" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="45%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="screenDark" x1="50" y1="25" x2="265" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#07122B" />
            <stop offset="55%" stopColor="#0E204D" />
            <stop offset="100%" stopColor="#1B3575" />
          </linearGradient>
          <linearGradient id="barCyan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3048F5" />
          </linearGradient>
          <linearGradient id="lineCyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
          <filter id="screenGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <path d="M58 16 L256 8 L278 138 L36 150 Z" fill="url(#lidMetal)" />
        <path d="M64 23 L250 16 L269 131 L44 142 Z" fill="#0B1220" />
        <path d="M69 28 L245 21 L262 125 L50 135 Z" fill="url(#screenDark)" />
        <path d="M69 28 L245 21 L262 125 L50 135 Z" stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1.2" />

        <circle cx="78" cy="38" r="2.2" fill="#22D3EE" />
        <circle cx="86" cy="38" r="2.2" fill="#3048F5" />
        <circle cx="94" cy="38" r="2.2" fill="#64748B" />
        <rect x="130" y="34" width="60" height="4" rx="2" fill="#1E3A8A" opacity="0.8" />

        <rect x="72" y="48" width="46" height="20" rx="3" fill="#122B66" stroke="#3048F5" strokeOpacity="0.5" />
        <rect x="124" y="47" width="46" height="20" rx="3" fill="#122B66" stroke="#22D3EE" strokeOpacity="0.45" />
        <rect x="176" y="45" width="46" height="20" rx="3" fill="#122B66" stroke="#60A5FA" strokeOpacity="0.4" />

        <g transform="translate(68, 92) skewY(-4)">
          <rect x="0" y="18" width="8" height="16" rx="1.5" fill="url(#barCyan)" />
          <rect x="12" y="10" width="8" height="24" rx="1.5" fill="url(#barCyan)" />
          <rect x="24" y="2" width="8" height="32" rx="1.5" fill="url(#barCyan)" />
          <rect x="36" y="-6" width="8" height="40" rx="1.5" fill="#22D3EE" />
          <rect x="48" y="-14" width="8" height="48" rx="1.5" fill="#60A5FA" />
        </g>

        <polyline
          points="126,106 142,96 156,100 172,82 188,86 206,62"
          fill="none" stroke="url(#lineCyan)" strokeWidth="2.6"
          strokeLinecap="round" strokeLinejoin="round" filter="url(#screenGlow)"
        />
        <circle cx="206" cy="62" r="3" fill="#22D3EE" />
        <circle cx="172" cy="82" r="2.2" fill="#60A5FA" />

        <g transform="translate(228, 96)">
          <circle cx="0" cy="0" r="13" stroke="#1E3A8A" strokeWidth="4.5" fill="none" />
          <circle cx="0" cy="0" r="13" stroke="#22D3EE" strokeWidth="4.5" strokeDasharray="52 30" fill="none" />
          <circle cx="0" cy="0" r="13" stroke="#3048F5" strokeWidth="4.5" strokeDasharray="20 62" strokeDashoffset="-52" fill="none" />
        </g>

        <line x1="68" y1="122" x2="250" y2="114" stroke="#1E3A8A" strokeOpacity="0.6" strokeWidth="1" />

        <path d="M28 156 L292 144 L312 172 L282 194 L24 202 L4 178 Z" fill="url(#baseMetal)" />
        <path d="M48 160 L276 150 L290 170 L56 182 Z" fill="#111827" opacity="0.82" />
        <g stroke="#334155" strokeWidth="1" opacity="0.7">
          <line x1="60" y1="166" x2="274" y2="156" />
          <line x1="62" y1="172" x2="278" y2="162" />
          <line x1="64" y1="178" x2="282" y2="168" />
        </g>
        <path d="M128 178 L220 173 L224 184 L130 189 Z" fill="#475569" opacity="0.7" />
        <path d="M24 202 L282 194" stroke="#22D3EE" strokeOpacity="0.65" strokeWidth="2" />
        <ellipse cx="164" cy="199" rx="130" ry="9" fill="#22D3EE" opacity="0.12" filter="url(#screenGlow)" />
      </svg>
    </div>
  );

  // ================= NAVY PANEL CONTENT (desktop) =================
  const NavyPanelContent = () => (
    <div className="relative w-full h-full flex flex-col justify-between p-6 md:p-7 text-white overflow-hidden select-none">
      <div className="glow-orb glow-orb-1"></div>
      <div className="glow-orb glow-orb-2"></div>
      <div className="glow-orb glow-orb-3"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <img src="/logo.png" alt="Data Obits Institute" className="w-8 h-8 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.55)]" />
          <div className="text-left leading-tight">
            <p className="text-sm font-black tracking-tight text-white">Data Obits</p>
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-cyan-300">Institute</p>
          </div>
        </div>
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-200/80">
          LEARN • PRACTICE • ACHIEVE
        </p>
      </div>

      <div className="relative z-10 my-2">
        <div className="max-w-[280px]">
          <h2 className="text-2xl xl:text-3xl font-extrabold leading-[1.12] tracking-tight mb-2">
            <span className="text-white block">Build Skills.</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue block">
              Unlock Opportunities.
            </span>
          </h2>
          <p className="text-brand-pale text-[11px] leading-relaxed">
            Your hub for Data Analytics, Data Science and Machine Learning.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mt-4 items-center">
          <div className="sm:col-span-5 space-y-2 relative z-20">
            {[
              { icon: <BarChart3 size={13} />, label: "Expert-Led Courses" },
              { icon: <Code2 size={13} />, label: "Hands-On Practice" },
              { icon: <Trophy size={13} />, label: "Certifications" },
              { icon: <Rocket size={13} />, label: "Real-World Projects" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-brand-blue/30 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(48,72,245,0.45)] shrink-0">
                  {item.icon}
                </div>
                <span className="text-[10px] font-semibold text-white/95 leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="sm:col-span-7 relative h-40 xl:h-44 flex items-center justify-center">
            <div className="absolute w-[118%] h-[80px] rounded-[50%] -rotate-12 border-2 border-cyan-400/45 shadow-[0_0_25px_rgba(34,211,238,0.55),inset_0_0_18px_rgba(48,72,245,0.35)] z-10"></div>

            <div className="absolute -top-1 left-0 z-30 p-1 rounded-md bg-white/10 border border-cyan-300/45 backdrop-blur-md shadow-[0_0_16px_rgba(34,211,238,0.45)] animate-float-slow">
              <Database size={12} className="text-cyan-300" />
            </div>
            <div className="absolute top-2 right-0 z-30 p-1 rounded-md bg-white/10 border border-brand-blue/55 backdrop-blur-md shadow-[0_0_16px_rgba(48,72,245,0.55)] animate-float" style={{ animationDelay: "1.5s" }}>
              <TrendingUp size={12} className="text-blue-300" />
            </div>

            <RealisticLaptop />

            <div className="absolute w-[118%] h-[80px] rounded-[50%] -rotate-12 border-2 border-transparent border-b-cyan-300/85 border-l-cyan-400/70 shadow-[0_0_22px_rgba(34,211,238,0.65)] z-30 pointer-events-none"></div>
          </div>
        </div>
      </div>

      <div className="relative z-10 rounded-2xl bg-gradient-to-r from-brand-blue/30 via-brand-blue/20 to-cyan-400/15 border border-cyan-300/30 backdrop-blur-md p-3 flex items-center justify-between gap-3 shadow-[0_0_25px_rgba(48,72,245,0.2)]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-cyan-400/20 border border-cyan-300/50 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.45)] shrink-0">
            <GraduationCap size={16} />
          </div>
          <p className="text-[10px] font-semibold text-white/95 leading-snug">
            Join a growing community <br className="hidden sm:block" />
            of future-ready data professionals.
          </p>
        </div>
        <button
          onClick={() => togglePanel(!isSignUp)}
          aria-label="Switch authentication mode"
          className="w-8 h-8 rounded-full bg-brand-blue hover:bg-cyan-400 hover:text-brand-navy text-white flex items-center justify-center shadow-[0_0_15px_rgba(48,72,245,0.6)] transition-all duration-300 hover:scale-110 active:scale-95 shrink-0"
        >
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );

  // ================= FULL-CARD CURVE (top of navy → bottom-center of white) =================
  // Drawn across the WHOLE card (viewBox 1200x700 = two equal halves).
  // Curve starts at the top of the navy side (x=600) and sweeps down
  // to under the center of the white form panel's bottom (x=900).
  const FullCardCurve = ({ side }: { side: "left" | "right" }) => {
    // side="left"  -> navy occupies LEFT half, curve ends under RIGHT half's bottom-center (x=900)
    // side="right" -> mirrored: navy occupies RIGHT half, curve ends under LEFT half's bottom-center (x=300)
    const path =
      side === "left"
        ? "M0,0 L600,0 C640,180 780,300 840,420 C880,500 900,600 900,700 L0,700 Z"
        : "M1200,0 L600,0 C560,180 420,300 360,420 C320,500 300,600 300,700 L1200,700 Z";

    const edge =
      side === "left"
        ? "M600,0 C640,180 780,300 840,420 C880,500 900,600 900,700"
        : "M600,0 C560,180 420,300 360,420 C320,500 300,600 300,700";

    return (
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`fullNavyGrad-${side}`} x1="0" y1="0" x2="1200" y2="700" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#020612" />
            <stop offset="45%" stopColor="#071431" />
            <stop offset="100%" stopColor="#0F2660" />
          </linearGradient>
        </defs>
        <path d={path} fill={`url(#fullNavyGrad-${side})`} />
        <path d={edge} fill="none" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="2" />
      </svg>
    );
  };

  // ================= OPTION D: CONSTELLATION / DATA NODES (FORM PANEL BG) =================
  const ConstellationBackground = () => (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      viewBox="0 0 600 700"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="nodeGlowCyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nodeGlowBlue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3048F5" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3048F5" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g opacity="0.55">
        <g stroke="#60A5FA" strokeOpacity="0.18" strokeWidth="1">
          <line x1="470" y1="80" x2="520" y2="120" />
          <line x1="520" y1="120" x2="560" y2="70" />
          <line x1="520" y1="120" x2="540" y2="180" />
          <line x1="470" y1="80" x2="420" y2="110" />
          <line x1="420" y1="110" x2="520" y2="120" />
          <line x1="560" y1="70" x2="580" y2="140" />
          <line x1="580" y1="140" x2="540" y2="180" />
        </g>
        <circle cx="470" cy="80" r="2.2" fill="#22D3EE" />
        <circle cx="520" cy="120" r="2.8" fill="#60A5FA" />
        <circle cx="560" cy="70" r="1.8" fill="#93C5FD" />
        <circle cx="540" cy="180" r="2" fill="#22D3EE" />
        <circle cx="420" cy="110" r="1.6" fill="#60A5FA" />
        <circle cx="580" cy="140" r="1.5" fill="#93C5FD" />
        <circle cx="520" cy="120" r="14" fill="url(#nodeGlowCyan)" />
      </g>

      <g opacity="0.55">
        <g stroke="#3048F5" strokeOpacity="0.15" strokeWidth="1">
          <line x1="40" y1="560" x2="90" y2="600" />
          <line x1="90" y1="600" x2="140" y2="560" />
          <line x1="90" y1="600" x2="70" y2="650" />
          <line x1="40" y1="560" x2="110" y2="520" />
          <line x1="110" y1="520" x2="90" y2="600" />
          <line x1="140" y1="560" x2="170" y2="620" />
        </g>
        <circle cx="40" cy="560" r="2" fill="#60A5FA" />
        <circle cx="90" cy="600" r="2.8" fill="#22D3EE" />
        <circle cx="140" cy="560" r="1.8" fill="#93C5FD" />
        <circle cx="70" cy="650" r="1.6" fill="#60A5FA" />
        <circle cx="110" cy="520" r="1.5" fill="#93C5FD" />
        <circle cx="170" cy="620" r="1.4" fill="#3048F5" />
        <circle cx="90" cy="600" r="14" fill="url(#nodeGlowBlue)" />
      </g>

      <g opacity="0.38">
        <line x1="530" y1="380" x2="570" y2="410" stroke="#60A5FA" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="530" cy="380" r="1.8" fill="#22D3EE" />
        <circle cx="570" cy="410" r="1.4" fill="#93C5FD" />
        <circle cx="530" cy="380" r="10" fill="url(#nodeGlowCyan)" />
      </g>

      <g opacity="0.38">
        <line x1="40" y1="300" x2="80" y2="340" stroke="#3048F5" strokeOpacity="0.18" strokeWidth="1" />
        <circle cx="40" cy="300" r="1.6" fill="#60A5FA" />
        <circle cx="80" cy="340" r="1.8" fill="#22D3EE" />
        <circle cx="80" cy="340" r="10" fill="url(#nodeGlowBlue)" />
      </g>
    </svg>
  );

  // ================= ICE-LEVEL GRID + ICE SHARDS BACKGROUND =================
  const IcePatternBackground = () => (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-[#EAF4FF] via-[#DCEEFF] to-[#EEF6FF]" />
      <div className="absolute bottom-0 left-0 right-0 h-[55%] bg-gradient-to-t from-white/80 via-cyan-50/40 to-transparent" />

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="iceGridStroke" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.15" />
            <stop offset="60%" stopColor="#7DD3FC" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="iceA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F7FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="iceB" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#CFFAFE" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="iceC" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0F9FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A5F3FC" stopOpacity="0.35" />
          </linearGradient>
          <filter id="iceBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
          <filter id="iceSoftGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <g stroke="url(#iceGridStroke)" strokeWidth="1.2" fill="none">
          <line x1="0" y1="440" x2="1440" y2="440" opacity="0.35" />
          <line x1="0" y1="500" x2="1440" y2="500" opacity="0.45" />
          <line x1="0" y1="570" x2="1440" y2="570" opacity="0.55" />
          <line x1="0" y1="650" x2="1440" y2="650" opacity="0.65" />
          <line x1="0" y1="740" x2="1440" y2="740" opacity="0.75" />
          <line x1="0" y1="830" x2="1440" y2="830" opacity="0.85" />
          <line x1="720" y1="440" x2="720" y2="900" />
          <line x1="600" y1="440" x2="520" y2="900" />
          <line x1="840" y1="440" x2="920" y2="900" />
          <line x1="480" y1="440" x2="320" y2="900" />
          <line x1="960" y1="440" x2="1120" y2="900" />
          <line x1="360" y1="440" x2="120" y2="900" />
          <line x1="1080" y1="440" x2="1320" y2="900" />
          <line x1="240" y1="440" x2="-80" y2="900" />
          <line x1="1200" y1="440" x2="1520" y2="900" />
        </g>

        <ellipse cx="260" cy="760" rx="220" ry="60" fill="#E0F7FF" opacity="0.55" filter="url(#iceSoftGlow)" />
        <ellipse cx="1150" cy="720" rx="260" ry="70" fill="#CFFAFE" opacity="0.5" filter="url(#iceSoftGlow)" />
        <ellipse cx="760" cy="840" rx="300" ry="70" fill="#DBEAFE" opacity="0.55" filter="url(#iceSoftGlow)" />
        <ellipse cx="130" cy="210" rx="160" ry="46" fill="#E0F7FF" opacity="0.45" filter="url(#iceSoftGlow)" />
        <ellipse cx="1320" cy="240" rx="170" ry="48" fill="#CFFAFE" opacity="0.4" filter="url(#iceSoftGlow)" />

        <g filter="url(#iceBlur)">
          <path d="M90 690 L170 640 L230 700 L160 760 Z" fill="url(#iceA)" />
          <path d="M170 640 L230 700 L210 672 Z" fill="#FFFFFF" opacity="0.7" />
          <path d="M250 720 L320 660 L390 730 L320 790 Z" fill="url(#iceB)" />
          <path d="M320 660 L390 730 L352 700 Z" fill="#FFFFFF" opacity="0.65" />
          <path d="M520 640 L610 580 L680 660 L590 720 Z" fill="url(#iceC)" />
          <path d="M610 580 L680 660 L640 632 Z" fill="#FFFFFF" opacity="0.7" />
          <path d="M700 730 L780 680 L850 750 L770 810 Z" fill="url(#iceA)" />
          <path d="M780 680 L850 750 L812 722 Z" fill="#FFFFFF" opacity="0.65" />
          <path d="M980 690 L1070 630 L1140 710 L1050 770 Z" fill="url(#iceB)" />
          <path d="M1070 630 L1140 710 L1100 682 Z" fill="#FFFFFF" opacity="0.7" />
          <path d="M1180 760 L1260 700 L1330 770 L1250 830 Z" fill="url(#iceC)" />
          <path d="M1260 700 L1330 770 L1295 740 Z" fill="#FFFFFF" opacity="0.65" />
          <path d="M60 170 L130 120 L190 180 L120 240 Z" fill="url(#iceB)" opacity="0.85" />
          <path d="M1260 150 L1330 105 L1390 165 L1320 220 Z" fill="url(#iceA)" opacity="0.8" />
          <path d="M430 780 L470 755 L500 790 L460 815 Z" fill="url(#iceC)" opacity="0.9" />
          <path d="M880 780 L920 756 L950 790 L910 814 Z" fill="url(#iceA)" opacity="0.9" />
          <path d="M1120 200 L1150 180 L1172 205 L1142 225 Z" fill="url(#iceB)" opacity="0.8" />
          <path d="M340 180 L370 158 L392 184 L362 206 Z" fill="url(#iceC)" opacity="0.8" />
        </g>

        <g opacity="0.75">
          <path d="M170 640 L210 672" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M610 580 L640 632" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M1070 630 L1100 682" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M780 680 L812 722" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M320 660 L352 700" stroke="#FFFFFF" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4 lg:p-0 font-sans relative overflow-hidden">
      <IcePatternBackground />

      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white/85 backdrop-blur-md border-b border-brand-border z-40 flex shadow-sm">
        <button
          onClick={() => togglePanel(false)}
          className={`flex-1 py-3.5 text-sm font-bold transition-colors ${!isSignUp ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-brand-muted'}`}
        >
          Sign In
        </button>
        <button
          onClick={() => togglePanel(true)}
          className={`flex-1 py-3.5 text-sm font-bold transition-colors ${isSignUp ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-brand-muted'}`}
        >
          Register
        </button>
      </div>

      {/* ===== AUTH CARD ===== */}
      <div className="auth-perimeter-wrap relative w-full max-w-[1100px] lg:min-h-[620px] mt-14 lg:mt-0 z-10">
        <div className="auth-perimeter-glow" aria-hidden="true"></div>

        <div className="relative w-full lg:min-h-[620px] bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 overflow-hidden flex">

          {/* ================= LEFT SIDE (LOGIN) ================= */}
          <div className={`w-full lg:w-1/2 relative z-10 ${isSignUp ? 'hidden lg:block' : 'block'}`}>
            <ConstellationBackground />

            <div className={`absolute inset-0 hidden lg:flex flex-col items-center justify-center p-10 transition-all duration-700 ease-in-out z-20
              ${isSignUp ? 'opacity-0 pointer-events-none -translate-x-20' : 'opacity-100 pointer-events-auto translate-x-0'}`}>
              <div className="w-full max-w-md">

                <div className="flex items-center justify-start gap-2.5 mb-5">
                  <img src="/logo.png" alt="Data Obits Institute" className="w-9 h-9 object-contain" />
                  <div className="leading-tight">
                    <p className="text-base font-black tracking-tight text-brand-navy">Data Obits</p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-brand-blue">Institute</p>
                  </div>
                </div>

                <div className="mb-6 text-left">
                  <h1 className="text-3xl font-bold text-brand-navy mb-1.5 flex items-center gap-2">
                    Welcome Back <span className="text-2xl">👋</span>
                  </h1>
                  <p className="text-brand-muted text-sm">Sign in to continue your learning journey.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type="email" className="input-field py-2.5 pl-11" placeholder="you@example.com"
                        value={loginData.email} onChange={e => setLoginData({ ...loginData, email: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">Password</label>
                    <div className="relative">
                      <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type={showLoginPass ? "text" : "password"} className="input-field py-2.5 pl-11 pr-10" placeholder="••••••••"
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
                  <button type="submit" className="btn-primary w-full py-3 flex justify-center items-center gap-2 text-base shadow-lg shadow-brand-blue/20">
                    Sign In <ArrowRight size={18} />
                  </button>
                </form>

                <div className="mt-5 text-center">
                  <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-blue transition-colors">
                    <ArrowLeft size={16} /> Back to Home
                  </Link>
                </div>
              </div>
            </div>

            {/* left navy panel content (still inside left half for layout) */}
            <div
              className={`hidden lg:block absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] z-30
              ${isSignUp ? 'translate-x-0' : '-translate-x-full'}`}
            >
              <div className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
                   style={{ transform: isSignUp ? 'rotateY(0deg)' : 'rotateY(-8deg)' }}>
                <NavyPanelContent />
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE (REGISTER) ================= */}
          <div className={`w-full lg:w-1/2 relative z-10 ${!isSignUp ? 'hidden lg:block' : 'block'}`}>
            <ConstellationBackground />

            <div className={`absolute inset-0 hidden lg:flex flex-col items-center justify-center p-6 transition-all duration-700 ease-in-out z-20
              ${isSignUp ? 'opacity-100 pointer-events-auto translate-x-0' : 'opacity-0 pointer-events-none translate-x-20'}`}>
              <div className="w-full max-w-md">

                <div className="mb-3 text-left">
                  <div className="flex items-center justify-start gap-2 mb-2">
                    <img src="/logo.png" alt="Data Obits Institute" className="w-7 h-7 object-contain" />
                    <div className="leading-tight">
                      <p className="text-sm font-black tracking-tight text-brand-navy">Data Obits</p>
                      <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-brand-blue">Institute</p>
                    </div>
                  </div>
                  <h1 className="text-2xl font-bold text-brand-navy mb-0.5">Create Account</h1>
                  <p className="text-brand-muted text-xs">Join thousands of learners today.</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-2.5">
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Full Name</label>
                    <input type="text" className="input-field py-2 text-sm" placeholder="e.g. Michael Faraday"
                      onChange={e => setRegisterData({ ...registerData, full_name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Username</label>
                    <input type="text" className="input-field py-2 text-sm" placeholder="Choose a unique username"
                      onChange={e => setRegisterData({ ...registerData, username: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Email Address</label>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type="email" className="input-field py-2 text-sm pl-9" placeholder="you@example.com"
                        onChange={e => setRegisterData({ ...registerData, email: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Password</label>
                    <div className="relative">
                      <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type={showRegPass ? "text" : "password"} className="input-field py-2 text-sm pl-9 pr-9" placeholder="Create a strong password"
                        onChange={e => setRegisterData({ ...registerData, password: e.target.value })} required />
                      <button type="button" onClick={() => setShowRegPass(!showRegPass)} className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-brand-muted hover:text-brand-navy">
                        {showRegPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Confirm Password</label>
                    <div className="relative">
                      <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type={showConfirmPass ? "text" : "password"} className="input-field py-2 text-sm pl-9 pr-9" placeholder="Confirm your password"
                        onChange={e => setConfirmPassword(e.target.value)} required />
                      <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-brand-muted hover:text-brand-navy">
                        {showConfirmPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full py-2.5 flex justify-center items-center gap-2 text-sm shadow-lg shadow-brand-blue/20 !mt-3">
                    Sign Up <ArrowRight size={16} />
                  </button>
                </form>

                <div className="mt-3 text-center">
                  <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted hover:text-brand-blue transition-colors">
                    <ArrowLeft size={14} /> Back to Home
                  </Link>
                </div>
              </div>
            </div>

            {/* right navy panel content */}
            <div
              className={`hidden lg:block absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] z-30
              ${isSignUp ? 'translate-x-full' : 'translate-x-0'}`}
            >
              <div className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
                   style={{ transform: isSignUp ? 'rotateY(8deg)' : 'rotateY(0deg)' }}>
                <NavyPanelContent />
              </div>
            </div>
          </div>

          {/* ===== FULL-CARD CURVE OVERLAY (spans both halves) ===== */}
          {/* Shown on login state? No — the navy panel itself is hidden on login. */}
          {/* On register state, the left navy panel slides in; the curve overlay draws the full bent shape. */}
          <div
            className={`hidden lg:block absolute inset-0 z-30 pointer-events-none transition-all duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]
            ${isSignUp ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`}
          >
            <FullCardCurve side="left" />
          </div>

        </div>

        {/* ================= MOBILE INTERACTIVE FORMS (UNTOUCHED) ================= */}
        <div className="lg:hidden relative z-20 bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden">
          <div className="relative bg-gradient-to-br from-[#020612] via-[#071431] to-[#0F2660] px-5 pt-5 pb-5 text-white overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-blue/25 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-cyan-400/15 rounded-full blur-2xl"></div>
            <div className="relative z-10 flex items-center gap-2 mb-3">
              <img src="/logo.png" alt="Data Obits Institute" className="w-8 h-8 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.55)]" />
              <div className="leading-tight">
                <p className="text-sm font-black tracking-tight text-white">Data Obits</p>
                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-cyan-300">Institute</p>
              </div>
            </div>
            <p className="relative z-10 text-[9px] font-bold uppercase tracking-[0.25em] text-cyan-200/80 mb-2">
              LEARN • PRACTICE • ACHIEVE
            </p>
            <h2 className="relative z-10 text-xl font-extrabold leading-tight">
              <span className="text-white block">Build Skills.</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue block">
                Unlock Opportunities.
              </span>
            </h2>
            <p className="relative z-10 text-brand-pale text-[11px] leading-relaxed mt-2">
              Your hub for Data Analytics, Data Science and Machine Learning.
            </p>
          </div>

          <div className="p-5">
            {!isSignUp ? (
              <div>
                <h1 className="text-xl font-bold text-brand-navy mb-1 flex items-center gap-2">
                  Welcome Back <span className="text-lg">👋</span>
                </h1>
                <p className="text-brand-muted text-xs mb-4">Sign in to continue your learning journey.</p>

                <form onSubmit={handleLogin} className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type="email" className="input-field py-2.5 pl-10 text-sm" placeholder="you@example.com"
                        value={loginData.email} onChange={e => setLoginData({ ...loginData, email: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type={showLoginPass ? "text" : "password"} className="input-field py-2.5 pl-10 pr-10 text-sm" placeholder="••••••••"
                        value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })} required />
                      <button type="button" onClick={() => setShowLoginPass(!showLoginPass)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-brand-muted hover:text-brand-navy">
                        {showLoginPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 text-brand-text">
                      <input type="checkbox" className="rounded border-brand-border text-brand-blue focus:ring-brand-blue" /> Remember me
                    </label>
                    <Link to="/forgot-password" className="font-medium text-brand-blue hover:underline">Forgot password?</Link>
                  </div>
                  <button type="submit" className="btn-primary w-full py-2.5 flex justify-center items-center gap-2 text-sm shadow-lg shadow-brand-blue/20">
                    Sign In <ArrowRight size={16} />
                  </button>
                </form>

                <div className="mt-4 text-center">
                  <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted hover:text-brand-blue transition-colors">
                    <ArrowLeft size={14} /> Back to Home
                  </Link>
                </div>

                <p className="text-center text-xs text-brand-muted mt-3">
                  Don't have an account?{" "}
                  <button onClick={() => togglePanel(true)} className="text-brand-blue font-bold">Register</button>
                </p>
              </div>
            ) : (
              <div>
                <h1 className="text-xl font-bold text-brand-navy mb-0.5">Create Account</h1>
                <p className="text-brand-muted text-xs mb-4">Join thousands of learners today.</p>

                <form onSubmit={handleRegister} className="space-y-2.5">
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Full Name</label>
                    <input type="text" className="input-field py-2 text-sm" placeholder="e.g. Michael Faraday"
                      onChange={e => setRegisterData({ ...registerData, full_name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Username</label>
                    <input type="text" className="input-field py-2 text-sm" placeholder="Choose a unique username"
                      onChange={e => setRegisterData({ ...registerData, username: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Email Address</label>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type="email" className="input-field py-2 text-sm pl-9" placeholder="you@example.com"
                        onChange={e => setRegisterData({ ...registerData, email: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Password</label>
                    <div className="relative">
                      <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type={showRegPass ? "text" : "password"} className="input-field py-2 text-sm pl-9 pr-9" placeholder="Create a strong password"
                        onChange={e => setRegisterData({ ...registerData, password: e.target.value })} required />
                      <button type="button" onClick={() => setShowRegPass(!showRegPass)} className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-brand-muted hover:text-brand-navy">
                        {showRegPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-navy mb-1">Confirm Password</label>
                    <div className="relative">
                      <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                      <input type={showConfirmPass ? "text" : "password"} className="input-field py-2 text-sm pl-9 pr-9" placeholder="Confirm your password"
                        onChange={e => setConfirmPassword(e.target.value)} required />
                      <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-brand-muted hover:text-brand-navy">
                        {showConfirmPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full py-2.5 flex justify-center items-center gap-2 text-sm shadow-lg shadow-brand-blue/20 !mt-3">
                    Sign Up <ArrowRight size={16} />
                  </button>
                </form>

                <div className="mt-3 text-center">
                  <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted hover:text-brand-blue transition-colors">
                    <ArrowLeft size={14} /> Back to Home
                  </Link>
                </div>

                <p className="text-center text-xs text-brand-muted mt-3">
                  Already have an account?{" "}
                  <button onClick={() => togglePanel(false)} className="text-brand-blue font-bold">Sign In</button>
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
