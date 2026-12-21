import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap, ArrowRight, Star, Users, BookOpen,
  CheckCircle, Loader2, Lock, X, ShieldCheck, Quote,
  Target, Zap, Briefcase, Award, TrendingUp, Code2,
  Database, PlayCircle, ChevronDown, Menu, Rocket,
  BarChart3, Cpu, Layers
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import api from "../../lib/api";

/* ================= REVEAL (IntersectionObserver) ================= */
const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

/* ================= 3D LAPTOP ILLUSTRATION ================= */
const HeroLaptop = () => (
  <div className="relative w-full max-w-[420px] mx-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]">
    <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <defs>
        <linearGradient id="heroLid" x1="40" y1="10" x2="360" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="35%" stopColor="#94A3B8" />
          <stop offset="70%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="heroBase" x1="20" y1="200" x2="380" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="45%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="heroScreen" x1="60" y1="30" x2="330" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#07122B" />
          <stop offset="55%" stopColor="#0E204D" />
          <stop offset="100%" stopColor="#1B3575" />
        </linearGradient>
        <linearGradient id="heroBar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#3048F5" />
        </linearGradient>
        <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <filter id="heroGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <path d="M72 20 L320 10 L348 172 L46 188 Z" fill="url(#heroLid)" />
      <path d="M80 29 L312 20 L336 163 L56 178 Z" fill="#0B1220" />
      <path d="M86 35 L306 26 L327 155 L64 169 Z" fill="url(#heroScreen)" />
      <path d="M86 35 L306 26 L327 155 L64 169 Z" stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1.4" />

      <circle cx="98" cy="48" r="2.6" fill="#22D3EE" />
      <circle cx="108" cy="48" r="2.6" fill="#3048F5" />
      <circle cx="118" cy="48" r="2.6" fill="#64748B" />
      <rect x="162" y="43" width="76" height="5" rx="2.5" fill="#1E3A8A" opacity="0.8" />

      <rect x="92" y="60" width="58" height="25" rx="4" fill="#122B66" stroke="#3048F5" strokeOpacity="0.5" />
      <rect x="156" y="59" width="58" height="25" rx="4" fill="#122B66" stroke="#22D3EE" strokeOpacity="0.45" />
      <rect x="220" y="57" width="58" height="25" rx="4" fill="#122B66" stroke="#60A5FA" strokeOpacity="0.4" />

      <g transform="translate(88, 118) skewY(-4)">
        <rect x="0" y="22" width="10" height="20" rx="2" fill="url(#heroBar)" />
        <rect x="15" y="12" width="10" height="30" rx="2" fill="url(#heroBar)" />
        <rect x="30" y="2" width="10" height="40" rx="2" fill="url(#heroBar)" />
        <rect x="45" y="-8" width="10" height="50" rx="2" fill="#22D3EE" />
        <rect x="60" y="-18" width="10" height="60" rx="2" fill="#60A5FA" />
      </g>

      <polyline
        points="160,135 180,122 198,127 218,104 238,109 262,78"
        fill="none" stroke="url(#heroLine)" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round" filter="url(#heroGlow)"
      />
      <circle cx="262" cy="78" r="3.5" fill="#22D3EE" />
      <circle cx="218" cy="104" r="2.6" fill="#60A5FA" />

      <g transform="translate(288, 122)">
        <circle cx="0" cy="0" r="16" stroke="#1E3A8A" strokeWidth="5.5" fill="none" />
        <circle cx="0" cy="0" r="16" stroke="#22D3EE" strokeWidth="5.5" strokeDasharray="65 38" fill="none" />
        <circle cx="0" cy="0" r="16" stroke="#3048F5" strokeWidth="5.5" strokeDasharray="25 78" strokeDashoffset="-65" fill="none" />
      </g>

      <line x1="86" y1="152" x2="318" y2="142" stroke="#1E3A8A" strokeOpacity="0.6" strokeWidth="1" />

      <path d="M34 200 L364 185 L390 220 L352 248 L30 258 L4 228 Z" fill="url(#heroBase)" />
      <path d="M60 205 L344 192 L364 218 L70 232 Z" fill="#111827" opacity="0.82" />
      <g stroke="#334155" strokeWidth="1" opacity="0.7">
        <line x1="75" y1="213" x2="340" y2="200" />
        <line x1="78" y1="221" x2="346" y2="208" />
        <line x1="80" y1="229" x2="352" y2="216" />
      </g>
      <path d="M160 228 L275 222 L280 236 L163 243 Z" fill="#475569" opacity="0.7" />
      <path d="M30 258 L352 248" stroke="#22D3EE" strokeOpacity="0.65" strokeWidth="2.5" />
      <ellipse cx="205" cy="252" rx="165" ry="12" fill="#22D3EE" opacity="0.12" filter="url(#heroGlow)" />
    </svg>
  </div>
);

/* ================= FLOATING GLASS TILE ================= */
const GlassTile = ({ icon, className = "", delay = 0 }: { icon: React.ReactNode; className?: string; delay?: number }) => (
  <div
    className={`absolute p-2.5 rounded-xl bg-white/10 border border-cyan-300/40 backdrop-blur-md shadow-[0_0_22px_rgba(34,211,238,0.45)] animate-float ${className}`}
    style={{ animationDelay: `${delay}s` }}
  >
    {icon}
  </div>
);

/* ================= PARTICLE FIELD ================= */
const ParticleField = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {[...Array(24)].map((_, i) => (
      <span
        key={i}
        className="absolute rounded-full bg-cyan-300/60"
        style={{
          width: `${2 + (i % 3)}px`,
          height: `${2 + (i % 3)}px`,
          left: `${(i * 37) % 100}%`,
          top: `${(i * 53) % 100}%`,
          animation: `particleFloat ${6 + (i % 5)}s ease-in-out infinite`,
          animationDelay: `${(i % 7) * 0.4}s`,
          opacity: 0.25 + (i % 4) * 0.12,
        }}
      />
    ))}
  </div>
);

/* ================= TECH MARQUEE ================= */
const TECH_ROWS = [
  { dir: "normal", speed: "38s", items: ["Python", "SQL", "Microsoft", "Power BI", "TensorFlow"] },
  { dir: "reverse", speed: "46s", items: ["Google", "AWS", "PyTorch", "IBM", "Meta"] },
  { dir: "normal", speed: "54s", items: ["Pandas", "NumPy", "Scikit-Learn", "Excel", "Tableau"] },
];

const TechMarquee = () => (
  <section className="relative bg-[#071735] py-12 overflow-hidden border-y border-white/10">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl"></div>
    </div>
    <div className="relative z-10 space-y-6">
      {TECH_ROWS.map((row, rIdx) => (
        <div key={rIdx} className="flex whitespace-nowrap overflow-hidden">
          <div
            className="flex gap-12 pr-12 shrink-0"
            style={{ animation: `marquee-${row.dir} ${row.speed} linear infinite` }}
          >
            {[...row.items, ...row.items, ...row.items].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-2 text-brand-pale/80 font-bold text-sm md:text-base tracking-wide"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                {item}
              </span>
            ))}
          </div>
          <div
            className="flex gap-12 pr-12 shrink-0"
            style={{ animation: `marquee-${row.dir} ${row.speed} linear infinite` }}
            aria-hidden="true"
          >
            {[...row.items, ...row.items, ...row.items].map((item, i) => (
              <span
                key={`${item}-dup-${i}`}
                className="inline-flex items-center gap-2 text-brand-pale/80 font-bold text-sm md:text-base tracking-wide"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

/* ================= SCROLL-ANIMATED TIMELINE ================= */
const JourneyTimeline = () => {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const visible = Math.min(1, Math.max(0, (vh - rect.top) / (rect.height + vh * 0.5)));
      setProgress(visible);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const stages = [
    { icon: <Target size={22} />, title: "Discover", desc: "Find your pathway and understand the roadmap ahead." },
    { icon: <BookOpen size={22} />, title: "Learn", desc: "Work through sequential lessons with no skipping." },
    { icon: <Code2 size={22} />, title: "Practise", desc: "Reinforce concepts in interactive practice environments." },
    { icon: <Briefcase size={22} />, title: "Build", desc: "Complete assessments and build your capstone portfolio." },
    { icon: <Rocket size={22} />, title: "Grow", desc: "Graduate with a verified certificate and job-ready confidence." },
  ];

  return (
    <div ref={ref} className="relative">
      <div className="absolute top-[28px] left-[8%] right-[8%] h-1 bg-white/10 rounded-full hidden md:block">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-brand-blue rounded-full transition-all duration-300"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 relative z-10">
        {stages.map((s, i) => (
          <Reveal key={s.title} delay={i * 120}>
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-brand-navy border-2 border-brand-blue rounded-full flex items-center justify-center text-cyan-300 shadow-[0_0_20px_rgba(48,72,245,0.5)] mb-3 relative">
                {s.icon}
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-cyan-400 text-brand-navy rounded-full text-[10px] font-black flex items-center justify-center border-2 border-brand-navy">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-bold text-white text-sm mb-1">{s.title}</h3>
              <p className="text-brand-pale text-[11px] leading-relaxed max-w-[160px] mx-auto">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

/* ================= MAIN ================= */
export default function LandingPage() {
  const navigate = useNavigate();
  const [topCourses, setTopCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    api.get("/public-courses/")
      .then(res => {
        const data = res.data.results ? res.data.results : res.data;
        setTopCourses(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load top courses:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fallbackImages = [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
  ];

  const getImageUrl = (course: any, index: number) => {
    if (course.image) {
      if (course.image.startsWith("http")) return course.image;
      const hostname = window.location.hostname;
      const backendHost =
        hostname === "localhost" || hostname === "127.0.0.1"
          ? "http://127.0.0.1:8000"
          : `http://${hostname}:8000`;
      return `${backendHost}${course.image.startsWith("/") ? "" : "/"}${course.image}`;
    }
    return fallbackImages[index % fallbackImages.length];
  };

  const handleCourseClick = (course: any) => {
    const token = localStorage.getItem("access_token");
    if (token) navigate(`/app/courses/${course.slug}`);
    else setSelectedCourse(course);
  };

  return (
    <div className="min-h-screen bg-[#F7F9FD] font-sans overflow-x-hidden">
      {/* ============ AUTH UNLOCK MODAL ============ */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="w-16 h-16 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock size={28} />
            </div>
            <h3 className="text-xl font-bold text-brand-navy text-center mb-2">Unlock This Course</h3>
            <p className="text-sm text-brand-muted text-center mb-6">
              To access <strong className="text-brand-navy">{selectedCourse.title}</strong>, please log in or create a free account.
            </p>
            <div className="flex flex-col gap-3">
              <Link to="/login" className="btn-primary w-full py-3 rounded-xl text-center">Log In</Link>
              <Link to="/register" className="btn-secondary w-full py-3 rounded-xl text-center">Create Free Account</Link>
            </div>
          </div>
        </div>
      )}

      {/* ============ STICKY NAV ============ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "h-14 md:h-16 bg-[#071735]/90 backdrop-blur-xl border-b border-cyan-400/30 shadow-[0_4px_30px_rgba(34,211,238,0.15)]"
            : "h-16 md:h-20 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg md:text-xl font-bold text-white">
            <img src="/logo.png" alt="Data Obits Institute" className="w-8 h-8 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
            Data Obits <span className="font-normal text-brand-pale text-xs md:text-sm mt-1 md:mt-2">Institute</span>
          </Link>

          <div className="hidden md:flex gap-8 text-sm font-medium text-white/90">
            <a href="#hero" className="text-cyan-300 border-b-2 border-cyan-300 pb-1">Home</a>
            <a href="#courses" className="hover:text-cyan-300 transition-colors">Courses</a>
            <a href="#how-it-works" className="hover:text-cyan-300 transition-colors">How It Works</a>
            <a href="#about" className="hover:text-cyan-300 transition-colors">Why Us</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors">
              Login
            </Link>
            <Link to="/register" className="px-4 py-2 text-sm font-bold text-white bg-brand-blue rounded-lg hover:bg-blue-600 transition-colors shadow-[0_0_18px_rgba(48,72,245,0.5)]">
              Register
            </Link>
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenu(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenu && (
          <div className="md:hidden bg-[#071735]/95 backdrop-blur-xl border-b border-cyan-400/20 px-4 pb-4">
            <div className="flex flex-col gap-3 py-3 text-sm font-medium text-white">
              <a href="#hero" onClick={() => setMobileMenu(false)} className="py-2">Home</a>
              <a href="#courses" onClick={() => setMobileMenu(false)} className="py-2">Courses</a>
              <a href="#how-it-works" onClick={() => setMobileMenu(false)} className="py-2">How It Works</a>
              <a href="#about" onClick={() => setMobileMenu(false)} className="py-2">Why Us</a>
            </div>
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1 text-center py-2.5 text-sm font-medium text-white border border-white/25 rounded-lg">Login</Link>
              <Link to="/register" className="flex-1 text-center py-2.5 text-sm font-bold text-white bg-brand-blue rounded-lg">Register</Link>
            </div>
          </div>
        )}
      </nav>

      {/* ============ HERO ============ */}
      <section id="hero" className="relative w-full min-h-[620px] md:min-h-[780px] flex items-center bg-[#071735] overflow-hidden pt-20">
        <ParticleField />
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-brand-blue/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-[32rem] h-[32rem] bg-cyan-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }}></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,23,53,0.9)_100%)]"></div>
        </div>

        <div className="relative z-20 mx-auto max-w-7xl w-full px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-12 md:py-20">
          <div className="max-w-xl animate-[slideUp_0.9s_ease-out]">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-cyan-300/30 px-3 md:px-4 py-1.5 text-[10px] md:text-xs font-bold uppercase tracking-widest text-cyan-300 mb-5 shadow-[0_0_18px_rgba(34,211,238,0.25)]">
              <GraduationCap size={14} /> Learn • Practice • Achieve
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05] mb-5 animate-[slideUp_1s_ease-out]">
              <span className="text-white block">Build Skills.</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue block">
                Unlock Opportunities.
              </span>
            </h1>
            <p className="text-brand-pale text-sm md:text-lg leading-relaxed mb-8 animate-[slideUp_1.1s_ease-out]">
              Your hub for Data Analytics, Data Science and Machine Learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-10 animate-[slideUp_1.2s_ease-out]">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-6 py-3 text-sm md:text-base font-bold text-white bg-brand-blue rounded-xl shadow-[0_0_25px_rgba(48,72,245,0.5)] hover:bg-blue-600 hover:scale-105 transition-all"
              >
                Explore Courses <ArrowRight size={18} className="ml-2" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-6 py-3 text-sm md:text-base font-bold text-white border border-white/25 rounded-xl hover:bg-white/10 transition-all"
              >
                <PlayCircle size={18} className="mr-2" /> Watch Introduction
              </a>
            </div>
          </div>

          <div className="relative h-[320px] md:h-[420px] flex items-center justify-center">
            {/* Orbital rings */}
            <div className="absolute w-[110%] h-[75%] rounded-[50%] border-2 border-cyan-400/40 rotate-[-12deg] shadow-[0_0_30px_rgba(34,211,238,0.4)] z-0"></div>
            <div className="absolute w-[95%] h-[60%] rounded-[50%] border border-brand-blue/50 rotate-[18deg] z-0"></div>

            {/* Floating glass tiles */}
            <GlassTile icon={<Database size={16} className="text-cyan-300" />} className="top-2 left-2 md:left-6" />
            <GlassTile icon={<TrendingUp size={16} className="text-blue-300" />} className="top-6 right-2 md:right-6" delay={1.2} />
            <GlassTile icon={<BarChart3 size={16} className="text-cyan-300" />} className="bottom-8 left-4 md:left-10" delay={2} />

            <div className="relative z-20 w-full">
              <HeroLaptop />
            </div>
          </div>
        </div>
      </section>

      {/* ============ TECH MARQUEE ============ */}
      <TechMarquee />

      {/* ============ WHY DOI ============ */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 bg-[#F7F9FD] relative z-20">
        <Reveal>
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
              <ShieldCheck size={14} /> Why Learn With Data Obits Institute?
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">
              The Data Obits Standard
            </h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              We don't just hand you videos. We engineer competence through structure, rigour and real projects.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <BookOpen size={24} />, title: "Expert-Led Courses", desc: "Sequential, industry-aligned pathways taught by practitioners." },
            { icon: <Code2 size={24} />, title: "Hands-On Practice", desc: "Interactive SQL labs, assessments and practical exercises." },
            { icon: <Award size={24} />, title: "Certifications", desc: "Verified certificates earned only after proving competence." },
            { icon: <Rocket size={24} />, title: "Real-World Projects", desc: "Build a portfolio of capstones you can defend in interviews." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <div className="group bg-white border border-brand-border rounded-2xl p-6 h-full hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(48,72,245,0.15)] hover:border-brand-blue/40 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-brand-pale text-brand-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="font-bold text-brand-navy mb-2">{f.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ LEARNING PATHWAYS ============ */}
      <section id="how-it-works" className="bg-white py-16 md:py-24 relative z-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">
                Learning Pathways
              </h2>
              <p className="text-brand-muted max-w-2xl mx-auto">
                Choose the pathway that matches your career goal.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Data Analytics",
                desc: "Master Excel, SQL, Power BI and dashboarding to turn raw data into decisions.",
                icon: <BarChart3 size={26} />,
                img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
                to: "/app/courses",
              },
              {
                title: "Data Science",
                desc: "Python, statistics, machine learning foundations and end-to-end data workflows.",
                icon: <Database size={26} />,
                img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
                to: "/app/courses",
              },
              {
                title: "Machine Learning",
                desc: "Model building, evaluation, deployment and real-world ML project pipelines.",
                icon: <Cpu size={26} />,
                img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
                to: "/app/courses",
              },
            ].map((p, i) => (
              <Reveal key={p.title} delay={i * 150}>
                <Link
                  to={p.to}
                  className={`group block relative rounded-2xl overflow-hidden border border-brand-border shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 h-[340px] ${
                    i % 2 === 0 ? "md:translate-y-0" : "md:translate-y-6"
                  }`}
                >
                  <img src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/70 to-transparent"></div>
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <div className="w-11 h-11 rounded-xl bg-cyan-400/20 border border-cyan-300/50 text-cyan-300 flex items-center justify-center mb-3 backdrop-blur-sm">
                      {p.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-1.5">{p.title}</h3>
                    <p className="text-xs text-brand-pale leading-relaxed mb-3">{p.desc}</p>
                    <span className="inline-flex items-center gap-1 text-cyan-300 text-xs font-bold">
                      Explore Pathway <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LEARNING JOURNEY ============ */}
      <section className="bg-[#071735] py-16 md:py-24 relative z-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
                Your Roadmap to Competence
              </h2>
              <p className="text-brand-pale max-w-2xl mx-auto">
                We don't just hand you content. We guide you through a structured, five-stage transformation.
              </p>
            </div>
          </Reveal>
          <JourneyTimeline />
        </div>
      </section>

      {/* ============ PLATFORM SHOWCASE ============ */}
      <section className="bg-white py-16 md:py-24 relative z-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
                <Layers size={14} /> Inside the Platform
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">
                Learn on a Real Data Platform
              </h2>
              <p className="text-brand-muted max-w-2xl mx-auto">
                Lessons, dashboards, SQL practice, assessments and projects — all in one place.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Interactive Lessons", desc: "Structured content with videos, text, downloads and practice blocks.", icon: <BookOpen size={22} /> },
              { title: "Progress Dashboards", desc: "Track completion, milestones and pathway analytics at a glance.", icon: <BarChart3 size={22} /> },
              { title: "SQL Practice Labs", desc: "Write real queries in a practice environment inside lessons.", icon: <Code2 size={22} /> },
              { title: "Rigorous Assessments", desc: "Pass assessments to unlock the next module. No skipping.", icon: <CheckCircle size={22} /> },
              { title: "Capstone Projects", desc: "Submit real projects and receive grades to unlock certificates.", icon: <Briefcase size={22} /> },
              { title: "Resource Library", desc: "Downloadable materials, references and supplementary assets.", icon: <Layers size={22} /> },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="relative bg-gradient-to-br from-[#071735] to-[#0B1B3A] rounded-2xl p-6 border border-white/10 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300 group overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl group-hover:bg-cyan-400/20 transition-colors"></div>
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-cyan-400/15 border border-cyan-300/40 text-cyan-300 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      {s.icon}
                    </div>
                    <h3 className="font-bold text-white mb-1.5">{s.title}</h3>
                    <p className="text-xs text-brand-pale leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED COURSES ============ */}
      <section id="courses" className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 bg-[#F7F9FD] relative z-20">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
            <div>
              <div className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-2">Featured Pathways</div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy">Start Your Journey</h2>
              <p className="text-brand-muted mt-2 max-w-xl">
                Explore our most recently added industry-aligned courses. Click any course to begin.
              </p>
            </div>
            <Link to="/login" className="text-brand-blue font-semibold flex items-center gap-1 text-sm hover:underline whitespace-nowrap">
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-brand-blue" size={32} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {topCourses.map((course, idx) => (
              <Reveal key={course.id} delay={idx * 150}>
                <div
                  onClick={() => handleCourseClick(course)}
                  className="card group cursor-pointer hover:-translate-y-2 transition-all duration-300 border border-brand-border shadow-sm hover:shadow-xl bg-white p-0 flex flex-col overflow-hidden h-full"
                >
                  <div className="h-48 relative overflow-hidden bg-gray-200">
                    <img
                      src={getImageUrl(course, idx)}
                      alt={course.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deepNavy/60 via-transparent to-transparent opacity-80"></div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-brand-navy mb-3 line-clamp-2 group-hover:text-brand-blue transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-brand-text mb-6 leading-relaxed line-clamp-3 flex-1">
                      {course.description || "Start this course to learn practical skills and master the concepts required for real-world application."}
                    </p>
                    <div className="flex flex-wrap gap-y-2 justify-between items-center text-xs font-medium text-brand-muted border-t border-brand-border/60 pt-4 mt-auto">
                      <span className="flex items-center gap-1.5"><BookOpen size={14} /> {course.module_count || 0} Modules</span>
                      <span className="flex items-center gap-1.5"><CheckCircle size={14} /> {course.lesson_count || 0} Lessons</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
            {topCourses.length === 0 && (
              <div className="col-span-3 text-center py-12 text-brand-muted">
                No courses available yet. Check back soon!
              </div>
            )}
          </div>
        )}
      </section>

      {/* ============ ABOUT / WHY US ============ */}
      <section id="about" className="bg-[#071735] py-16 md:py-24 relative z-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
                Why Choose Data Obits Institute?
              </h2>
              <p className="text-brand-pale max-w-2xl mx-auto">
                We are not just another video library. We are an ecosystem designed to force competence.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <ShieldCheck size={32} />, title: "Strict Sequential Unlocking", desc: "We don't let you skip the basics. You must pass your assessments to unlock the next module." },
              { icon: <Code2 size={32} />, title: "Practical Rigor", desc: "No passive watching. You are forced to write code, solve problems, and build real-world projects." },
              { icon: <Users size={32} />, title: "Expert Mentorship", desc: "Stuck on a concept? Schedule a practical session with industry experts for direct clarity." },
              { icon: <Award size={32} />, title: "Verified Certification", desc: "Our certificates are issued only after you have proven your competence through assessments." },
              { icon: <TrendingUp size={32} />, title: "Portfolio Building", desc: "Graduate with a diverse range of real-world projects you can defend in any interview." },
              { icon: <Zap size={32} />, title: "Structured Pathway", desc: "A focused schedule with a clear starting and ending point. No more guessing what to learn." },
            ].map((feature, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="text-cyan-400 mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-brand-pale leading-relaxed">{feature.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 bg-white relative z-20">
        <Reveal>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">
              What Our Students Say
            </h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              Don't just take our word for it. Here is what the Data Obits community is saying.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Chidi O.", role: "Data Analyst", seed: "Chidi", bg: "b6e3f4", text: "I was stuck in the tutorial loop for 6 months. Data Obits forced me to actually build. The capstone project got me my first interview." },
            { name: "Aisha M.", role: "Career Switcher", seed: "Aisha", bg: "ffd5dc", text: "The strict unlocking seemed annoying at first, but it forced me to master the basics. I now understand SQL better than I ever thought possible." },
            { name: "Tunde A.", role: "Upskilling Professional", seed: "Tunde", bg: "c0aede", text: "The expert sessions changed everything for me. Knowing I could get direct feedback when stuck gave me the confidence to keep going." },
          ].map((testimonial, i) => (
            <Reveal key={i} delay={i * 150}>
              <div className="card p-6 bg-brand-pale/30 border border-brand-border rounded-2xl relative h-full hover:shadow-lg transition-shadow">
                <Quote className="text-brand-blue/20 absolute top-6 right-6" size={48} />
                <div className="flex text-yellow-400 mb-4">
                  <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
                </div>
                <p className="text-sm text-brand-text leading-relaxed mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <img
                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${testimonial.seed}&backgroundColor=${testimonial.bg}`}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                  />
                  <div>
                    <p className="text-sm font-bold text-brand-navy">{testimonial.name}</p>
                    <p className="text-xs text-brand-muted">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="bg-brand-deepNavy py-16 md:py-24 px-4 md:px-8 text-center relative z-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl"></div>
        </div>
        <Reveal className="relative z-10">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
            Your future in data starts here.
          </h2>
          <div className="flex justify-center mb-8">
            <Link
              to="/register"
              className="btn-primary py-3 px-8 text-base md:text-lg shadow-lg shadow-brand-blue/30 inline-flex items-center gap-2 rounded-xl bg-brand-blue hover:bg-blue-600 hover:scale-105 transition-all"
            >
              Start Learning <ArrowRight size={20} />
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-brand-pale text-sm font-medium">
            <span className="flex items-center gap-2"><ShieldCheck size={18} className="text-cyan-400" /> Learn from experts</span>
            <span className="flex items-center gap-2"><Award size={18} className="text-cyan-400" /> Get certified</span>
            <span className="flex items-center gap-2"><TrendingUp size={18} className="text-cyan-400" /> Advance your career</span>
          </div>
        </Reveal>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-brand-deepNavy pt-16 pb-8 relative z-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 text-xl font-bold text-white mb-4">
                <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
                Data Obits <span className="font-normal text-brand-pale text-sm mt-2">Institute</span>
              </div>
              <p className="text-brand-pale text-sm leading-relaxed mb-6">
                Turning beginners into job-ready data professionals through industry-aligned pathways, capstones, and real-world projects.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/share/1GEar4er9o/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-brand-blue transition-colors"
                  title="Facebook"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
                </a>
                <span className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 cursor-not-allowed" title="Instagram — coming soon" aria-disabled="true">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                </span>
                <span className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 cursor-not-allowed" title="LinkedIn — coming soon" aria-disabled="true">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                </span>
                <span className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 cursor-not-allowed" title="YouTube — coming soon" aria-disabled="true">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg>
                </span>
                <span className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 cursor-not-allowed" title="TikTok — coming soon" aria-disabled="true">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Platform</h3>
              <ul className="space-y-3">
                <li><Link to="/app/courses" className="text-brand-pale hover:text-white transition-colors text-sm">Course Catalogue</Link></li>
                <li><Link to="/app/capstones" className="text-brand-pale hover:text-white transition-colors text-sm">Capstone Projects</Link></li>
                <li><Link to="/app/library" className="text-brand-pale hover:text-white transition-colors text-sm">Resource Library</Link></li>
                <li><Link to="/app/certificates" className="text-brand-pale hover:text-white transition-colors text-sm">Certifications</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Company</h3>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-brand-pale hover:text-white transition-colors text-sm">About Us</Link></li>
                <li><Link to="/contact" className="text-brand-pale hover:text-white transition-colors text-sm">Contact Support</Link></li>
                <li><Link to="/faq" className="text-brand-pale hover:text-white transition-colors text-sm">FAQ</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Legal</h3>
              <ul className="space-y-3">
                <li><Link to="/privacy" className="text-brand-pale hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-brand-pale hover:text-white transition-colors text-sm">Terms of Service</Link></li>
                <li><Link to="/privacy" className="text-brand-pale hover:text-white transition-colors text-sm">Refund Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-brand-pale text-xs">
              © {new Date().getFullYear()} Data Obits Institute. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-brand-pale">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-green-400" /> Secure Payments by Paystack
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* ============ GLOBAL KEYFRAMES ============ */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee-normal {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        @keyframes marquee-reverse {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        @keyframes particleFloat {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { transform: translateY(-40px) scale(1.3); opacity: 0.9; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
          }
        }
      `}</style>
    </div>
  );
}
