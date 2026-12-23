import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap, ArrowRight, Star, Users, BookOpen,
  CheckCircle, Loader2, Lock, X, ShieldCheck, Quote,
  Target, Zap, Briefcase, Award, TrendingUp, Code2,
  Database, PlayCircle, PauseCircle, Menu, Rocket, BarChart3, Cpu, Layers,
  Brain, Network, Cloud, Shield, Server, Terminal, Flame
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import api from "../../lib/api";

/* ===================== REVEAL ===================== */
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

/* ===================== PARTICLE FIELD ===================== */
const ParticleField = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {[...Array(22)].map((_, i) => (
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
          opacity: 0.22 + (i % 4) * 0.12,
        }}
      />
    ))}
  </div>
);

/* ===================== HERO FLOATING DATA-SCIENCE ICONS ===================== */
const PythonMark = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.9 2C8.6 2 8.7 3.4 8.7 3.4V6h6.4v1.2H6.4S2 6.5 2 10.9c0 4.4 3.8 4.3 3.8 4.3h2.3v-2.6s-.1-3.8 3.7-3.8h6.4s3.5.1 3.5-3.4C21.8 5.4 18.7 2 11.9 2ZM8.4 3.9a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="#3776AB"/>
    <path d="M12.1 22c3.3 0 3.2-1.4 3.2-1.4V18h-6.4v-1.2h8.7S22 17.5 22 13.1c0-4.4-3.8-4.3-3.8-4.3h-2.3v2.6s.1 3.8-3.7 3.8H5.8S2.3 15.1 2.3 18.6C2.3 18.6 2.2 22 9 22h3.1Zm3.5-1.9a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" fill="#FFD343"/>
  </svg>
);

const FloatingIcon = ({
  children,
  className = "",
  delay = 0,
  duration = 8,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) => (
  <div
    className={`absolute z-10 pointer-events-none ${className}`}
    style={{
      animation: `iconFloat ${duration}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
    }}
  >
    <div className="relative p-2.5 rounded-xl bg-white/5 border border-cyan-300/30 backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.3)]">
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400/20 to-brand-blue/20 opacity-60"></div>
      <div className="relative z-10">{children}</div>
    </div>
  </div>
);

const HeroFloatingIcons = () => (
  <>
    <div className="hidden md:block">
      <FloatingIcon className="top-[6%] left-[8%]" delay={0} duration={9}>
        <PythonMark size={22} />
      </FloatingIcon>
      <FloatingIcon className="top-[12%] right-[8%]" delay={1.2} duration={11}>
        <Database size={20} className="text-cyan-300" />
      </FloatingIcon>
      <FloatingIcon className="top-[32%] left-[2%]" delay={2.4} duration={10}>
        <Brain size={20} className="text-blue-300" />
      </FloatingIcon>
      <FloatingIcon className="top-[38%] right-[2%]" delay={0.8} duration={12}>
        <BarChart3 size={20} className="text-cyan-300" />
      </FloatingIcon>
      <FloatingIcon className="bottom-[28%] left-[6%]" delay={1.8} duration={11}>
        <Network size={20} className="text-indigo-300" />
      </FloatingIcon>
      <FloatingIcon className="bottom-[30%] right-[6%]" delay={2.8} duration={9}>
        <Cloud size={20} className="text-cyan-300" />
      </FloatingIcon>
      <FloatingIcon className="bottom-[6%] left-[18%]" delay={3.4} duration={13}>
        <Cpu size={20} className="text-blue-300" />
      </FloatingIcon>
      <FloatingIcon className="bottom-[8%] right-[18%]" delay={4.0} duration={10}>
        <Shield size={20} className="text-cyan-300" />
      </FloatingIcon>
    </div>
    <div className="md:hidden">
      <FloatingIcon className="top-[2%] left-[4%]" delay={0} duration={9}>
        <PythonMark size={18} />
      </FloatingIcon>
      <FloatingIcon className="top-[0%] right-[4%]" delay={1.4} duration={11}>
        <Database size={18} className="text-cyan-300" />
      </FloatingIcon>
      <FloatingIcon className="top-[26%] left-[1%]" delay={2.2} duration={10}>
        <Brain size={18} className="text-blue-300" />
      </FloatingIcon>
      <FloatingIcon className="top-[24%] right-[1%]" delay={0.9} duration={12}>
        <BarChart3 size={18} className="text-cyan-300" />
      </FloatingIcon>
    </div>
  </>
);

/* ===================== TYPEWRITER BRAND SIGNATURE ===================== */
const BRAND_PAIRS = [
  { line1: "Data Obits Institute", line2: "Where Data Meets Possibility." },
  { line1: "Learn. Practice. Achieve.", line2: "Build the Skills That Move You Forward." },
  { line1: "Your Future Starts With Data.", line2: "Transform Knowledge Into Real-World Impact." },
];

const BrandSignature = () => {
  const [pairIndex, setPairIndex] = useState(0);
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [phase, setPhase] = useState<"typing1" | "typing2" | "pause" | "erasing">("typing1");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setShowCursor(v => !v), 500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLine1(BRAND_PAIRS[0].line1);
      setLine2(BRAND_PAIRS[0].line2);
      setPhase("pause");
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const current = BRAND_PAIRS[pairIndex];
    let timeout: number | undefined;

    if (phase === "typing1") {
      if (line1.length < current.line1.length) {
        timeout = window.setTimeout(() => setLine1(current.line1.slice(0, line1.length + 1)), 60);
      } else {
        timeout = window.setTimeout(() => setPhase("typing2"), 300);
      }
    } else if (phase === "typing2") {
      if (line2.length < current.line2.length) {
        timeout = window.setTimeout(() => setLine2(current.line2.slice(0, line2.length + 1)), 55);
      } else {
        timeout = window.setTimeout(() => setPhase("pause"), 2200);
      }
    } else if (phase === "pause") {
      timeout = window.setTimeout(() => setPhase("erasing"), 1000);
    } else if (phase === "erasing") {
      if (line2.length > 0) {
        timeout = window.setTimeout(() => setLine2(line2.slice(0, -1)), 25);
      } else if (line1.length > 0) {
        timeout = window.setTimeout(() => setLine1(line1.slice(0, -1)), 25);
      } else {
        timeout = window.setTimeout(() => {
          setPairIndex((pairIndex + 1) % BRAND_PAIRS.length);
          setPhase("typing1");
        }, 300);
      }
    }

    return () => { if (timeout) window.clearTimeout(timeout); };
  }, [line1, line2, phase, pairIndex]);

  return (
    <div className="relative z-20 mt-6 md:mt-8 text-center">
      <div className="inline-block text-left">
        <p
          className="text-xl md:text-3xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-white"
          aria-live="polite"
        >
          {line1}
          <span
            className={`inline-block w-[2px] h-[1em] align-middle ml-0.5 bg-cyan-300 transition-opacity ${
              showCursor ? "opacity-100" : "opacity-0"
            }`}
          />
        </p>
        <p className="text-sm md:text-lg font-medium mt-1 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-blue-300">
          {line2}
          {phase === "typing2" && (
            <span
              className={`inline-block w-[2px] h-[1em] align-middle ml-0.5 bg-cyan-300 ${
                showCursor ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </p>
      </div>
    </div>
  );
};

/* ===================== OFFICIAL TECH LOGOS (INLINE SVG) ===================== */
const PythonLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.9 2C8.6 2 8.7 3.4 8.7 3.4V6h6.4v1.2H6.4S2 6.5 2 10.9c0 4.4 3.8 4.3 3.8 4.3h2.3v-2.6s-.1-3.8 3.7-3.8h6.4s3.5.1 3.5-3.4C21.8 5.4 18.7 2 11.9 2ZM8.4 3.9a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="#3776AB"/>
    <path d="M12.1 22c3.3 0 3.2-1.4 3.2-1.4V18h-6.4v-1.2h8.7S22 17.5 22 13.1c0-4.4-3.8-4.3-3.8-4.3h-2.3v2.6s.1 3.8-3.7 3.8H5.8S2.3 15.1 2.3 18.6C2.3 18.6 2.2 22 9 22h3.1Zm3.5-1.9a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" fill="#FFD343"/>
  </svg>
);

const MicrosoftLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="9" height="9" fill="#F25022"/>
    <rect x="13" y="2" width="9" height="9" fill="#7FBA00"/>
    <rect x="2" y="13" width="9" height="9" fill="#00A4EF"/>
    <rect x="13" y="13" width="9" height="9" fill="#FFB900"/>
  </svg>
);

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z" fill="#4285F4"/>
    <path d="M12 22c2.7 0 5-.9 6.7-2.4l-3.2-2.5c-.9.6-2 1-3.5 1-2.7 0-5-1.8-5.8-4.3H3v2.6C4.7 19.8 8.1 22 12 22Z" fill="#34A853"/>
    <path d="M6.2 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H3C2.4 8.9 2 10.4 2 12s.4 3.1 1 4.4l3.2-2.6Z" fill="#FBBC05"/>
    <path d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 2.8 14.7 2 12 2 8.1 2 4.7 4.2 3 7.6l3.2 2.6C7 7.7 9.3 5.9 12 5.9Z" fill="#EA4335"/>
  </svg>
);

const MetaLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.6 7.5c-1.6 0-2.9 1.3-2.9 4.5 0 3.2 1.3 4.5 2.9 4.5 2.6 0 4.4-6.6 6.8-6.6 1.5 0 2.7 1.2 2.7 4.3 0 3.2 1.3 4.5 2.9 4.5 1.7 0 2.9-1.4 2.9-4.5 0-3.2-1.3-4.5-2.9-4.5-2.6 0-4.4 6.6-6.8 6.6-1.5 0-2.7-1.2-2.7-4.3 0-3.2-1.3-4.5-2.9-4.5Z" fill="#0081FB"/>
  </svg>
);

const AWSText = () => (
  <span className="text-[10px] font-black tracking-tight text-[#FF9900]">aws</span>
);

const IBMLogo = () => (
  <span className="text-[10px] font-black tracking-tight text-[#0062FF]">IBM</span>
);

const PowerBILogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="10" width="6" height="10" rx="1" fill="#F2C811"/>
    <rect x="10" y="6" width="6" height="14" rx="1" fill="#F2C811" opacity="0.85"/>
    <rect x="17" y="2" width="6" height="18" rx="1" fill="#F2C811" opacity="0.7"/>
  </svg>
);

const TensorFlowLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 4l9-4 9 4v5l-9-4-6 2.7V22l-3-1.3V4Z" fill="#FF6F00"/>
    <path d="M12 10l9 4v5l-9 4-6-2.7V15l6-2.7V10Z" fill="#FF8F00"/>
  </svg>
);

const PyTorchLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="13" r="8" stroke="#EE4C2C" strokeWidth="2.5" fill="none"/>
    <circle cx="15.5" cy="8" r="1.8" fill="#EE4C2C"/>
    <path d="M12 5a8 8 0 0 0-6 13" stroke="#EE4C2C" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  </svg>
);

const PandasLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="3" width="4" height="18" rx="2" fill="#150458"/>
    <rect x="14" y="6" width="4" height="12" rx="2" fill="#FFCA00"/>
    <circle cx="8" cy="6" r="1" fill="#FFCA00"/>
    <circle cx="16" cy="9" r="1" fill="#150458"/>
  </svg>
);

const NumPyLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 4h4l8 10V4h4v16h-4L8 10v10H4V4Z" fill="#013243"/>
    <circle cx="6" cy="6" r="1.4" fill="#4DABCF"/>
  </svg>
);

const SklearnLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7" cy="17" r="2.5" fill="#F89939"/>
    <circle cx="12" cy="12" r="2.5" fill="#3499CD"/>
    <circle cx="17" cy="7" r="2.5" fill="#E7502B"/>
  </svg>
);

const ExcelLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="10" height="18" rx="1.5" fill="#185C37"/>
    <path d="M4.5 7l3 5-3 5h2.4l1.8-3.2L10.5 17H13l-3-5 3-5h-2.5l-1.8 3.2L6.9 7H4.5Z" fill="#ffffff"/>
    <rect x="13" y="5" width="9" height="14" rx="1.5" fill="#21A366"/>
  </svg>
);

const TableauLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4M12 8l-2 4 2 4 2-4-2-4Z" stroke="#E97627" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="1.6" fill="#E97627"/>
  </svg>
);

const SQLLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="12" cy="6" rx="7" ry="3" fill="#4B8BBE"/>
    <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" stroke="#4B8BBE" strokeWidth="2" fill="none"/>
    <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" stroke="#306998" strokeWidth="2" fill="none"/>
  </svg>
);

const TECH_ROWS: { dir: "normal" | "reverse"; speed: string; items: { name: string; logo: React.ReactNode }[] }[] = [
  {
    dir: "normal",
    speed: "38s",
    items: [
      { name: "Python", logo: <PythonLogo /> },
      { name: "SQL", logo: <SQLLogo /> },
      { name: "Microsoft", logo: <MicrosoftLogo /> },
      { name: "Power BI", logo: <PowerBILogo /> },
      { name: "TensorFlow", logo: <TensorFlowLogo /> },
    ],
  },
  {
    dir: "reverse",
    speed: "46s",
    items: [
      { name: "Google", logo: <GoogleLogo /> },
      { name: "AWS", logo: <AWSText /> },
      { name: "PyTorch", logo: <PyTorchLogo /> },
      { name: "IBM", logo: <IBMLogo />},
      { name: "Meta", logo: <MetaLogo /> },
    ],
  },
  {
    dir: "normal",
    speed: "54s",
    items: [
      { name: "Pandas", logo: <PandasLogo /> },
      { name: "NumPy", logo: <NumPyLogo /> },
      { name: "Scikit-Learn", logo: <SklearnLogo /> },
      { name: "Excel", logo: <ExcelLogo /> },
      { name: "Tableau", logo: <TableauLogo /> },
    ],
  },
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
          <div className="flex gap-12 pr-12 shrink-0" style={{ animation: `marquee-${row.dir} ${row.speed} linear infinite` }}>
            {[...row.items, ...row.items, ...row.items].map((item, i) => (
              <span key={`${item.name}-${i}`} className="inline-flex items-center gap-2 text-brand-pale/90 font-bold text-sm md:text-base tracking-wide">
                {item.logo}
                {item.name}
              </span>
            ))}
          </div>
          <div className="flex gap-12 pr-12 shrink-0" style={{ animation: `marquee-${row.dir} ${row.speed} linear infinite` }} aria-hidden="true">
            {[...row.items, ...row.items, ...row.items].map((item, i) => (
              <span key={`${item.name}-dup-${i}`} className="inline-flex items-center gap-2 text-brand-pale/90 font-bold text-sm md:text-base tracking-wide">
                {item.logo}
                {item.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

/* ===================== THE REAL PROBLEM — STORY SECTION ===================== */
const PAIN_CARDS = [
  {
    number: "01",
    title: "The Tool Illusion",
    quote: "I paid ₦15,000 to learn the buttons. Then a real business question landed on my desk and my chest went tight.",
  },
  {
    number: "02",
    title: "The Endless Choice Trap",
    quote: "A catalogue with 250,000 courses is a maze, not a pathway. I finished three, then stopped choosing.",
  },
  {
    number: "03",
    title: "The Free Tutorial Loop",
    quote: "I watched a brilliant video at 11 PM. The next morning I couldn't remember which tool to open — let alone which problem to solve.",
  },
  {
    number: "04",
    title: "The Certificate Graveyard",
    quote: "A folder full of PDFs. Not one hiring manager has ever opened it.",
  },
  {
    number: "05",
    title: "The Silent Fear",
    quote: "What if I'm just... not smart enough for this?",
  },
];

const PROMISE_CARDS = [
  {
    quote: "I know the tool, but I don't know how to apply it.",
    promise: "We teach the business problem first. The tool is the answer, not the starting point.",
    icon: <Target size={24} />,
  },
  {
    quote: "I've paid for courses before and got nothing but a PDF.",
    promise: "Your capstone is not a certificate. It is a defended decision, a real analysis, a portfolio piece that proves you can think.",
    icon: <Award size={24} />,
  },
  {
    quote: "I don't need more content. I need a system that forces me to finish.",
    promise: "Sequential unlocking. Rigorous assessments. No skipping. No fast-forwarding. The structure is the product.",
    icon: <ShieldCheck size={24} />,
  },
];

const ProblemStorySection = () => {
  const quoteRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative bg-[#071735] overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[30rem] h-[30rem] bg-brand-blue/20 rounded-full blur-3xl" />
        <div className="absolute top-[45%] right-[5%] w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] left-[30%] w-[24rem] h-[24rem] bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-8 py-20 md:py-32">

        {/* Prologue — Eyebrow + Headline */}
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-cyan-300/30 px-4 py-1.5 text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-cyan-300 mb-6">
              <Flame size={12} className="text-orange-400" /> The Gap in the Learning
            </div>
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              You don't have a <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-rose-500">course</span> problem.
              <br />
              You have a <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue">competence</span> problem.
            </h2>
          </div>
        </Reveal>

        {/* CHAPTER 01 — 1 AM */}
        <div className="mt-20 md:mt-32 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <Reveal>
            <div>
              <p className="font-display italic text-cyan-300/80 text-xs md:text-sm uppercase tracking-[0.25em] mb-4">
                Chapter 01
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-snug mb-6">
                It's 1 AM. The tab is still open.
              </h3>
              <p className="text-brand-pale text-base md:text-lg leading-relaxed mb-4">
                You've watched the same SQL join explained four different ways. You understand it — you think. Then you open a blank file and your hands stop.
              </p>
              <p className="text-white text-base md:text-lg leading-relaxed">
                The problem was never the tool. You've known that for a while now.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-cyan-400/20 to-brand-blue/20 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=900"
                alt="A dim desk at 1 AM with an open laptop and a cold cup of coffee"
                className="relative rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.5)] border border-white/10 w-full h-[280px] md:h-[380px] object-cover -rotate-2"
              />
            </div>
          </Reveal>
        </div>

        {/* CHAPTER 02 — Five patterns */}
        <div className="mt-20 md:mt-32">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <p className="font-display italic text-cyan-300/80 text-xs md:text-sm uppercase tracking-[0.25em] mb-4">
                Chapter 02
              </p>
              <h3 className="font-display text-2xl md:text-4xl font-bold text-white leading-tight max-w-3xl mx-auto mb-4">
                These are the five patterns you've been told.
              </h3>
              <p className="text-brand-pale text-base md:text-lg max-w-2xl mx-auto">
                Whether it's analytics, data science, machine learning or AI — the same five stories show up. Algorithms, models, prediction, visualization: they all sit on the same missing foundation. None of these was the answer.
              </p>
            </div>
          </Reveal>

          {/* Horizontal scroll-snap on mobile, tilted row on desktop */}
          <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory md:justify-center md:flex-wrap custom-scrollbar">
            {PAIN_CARDS.map((card, i) => (
              <Reveal key={card.number} delay={i * 100}>
               <div
                  className={`pain-card-tilt flex-shrink-0 w-[280px] md:w-[220px] lg:w-[230px] snap-center rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur p-5 hover:bg-white/[0.08] hover:border-cyan-400/40 transition-all duration-300 ${
                    i % 2 === 0 ? "md:rotate-[-1.5deg]" : "md:rotate-[1.5deg]"
                  }`}
                >
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="font-display text-cyan-300 text-xl font-bold">{card.number}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-pale/50">Truth</span>
                  </div>
                  <h4 className="font-bold text-white text-sm mb-3 leading-snug">{card.title}</h4>
                  <p className="font-display italic text-brand-pale text-xs md:text-sm leading-relaxed">
                    "{card.quote}"
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Full-width chapter divider image */}
        <Reveal>
          <div className="mt-20 md:mt-32 relative rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1400"
              alt="A row of framed certificates on a wall, most of them dim"
              className="w-full h-[220px] md:h-[320px] object-cover object-center opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="font-display italic text-white text-lg md:text-2xl text-center px-6 max-w-2xl">
                The certificate was never the evidence. The ability to think was.
              </p>
            </div>
          </div>
        </Reveal>

        {/* CHAPTER 03 — What nobody teaches */}
        <div className="mt-20 md:mt-32 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <Reveal delay={150} className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-blue/20 to-cyan-400/20 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=900"
                alt="A whiteboard with a blurred chart and hand-drawn notes from a team meeting"
                className="relative rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.5)] border border-white/10 w-full h-[280px] md:h-[380px] object-cover rotate-1"
              />
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <div>
              <p className="font-display italic text-cyan-300/80 text-xs md:text-sm uppercase tracking-[0.25em] mb-4">
                Chapter 03
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-snug mb-6">
                What nobody teaches.
              </h3>
              <p className="text-brand-pale text-base md:text-lg leading-relaxed mb-4">
                Every course platform sells you the tool. Almost none sell you the thinking.
              </p>
              <p className="text-brand-pale text-base md:text-lg leading-relaxed mb-4">
                They teach you what a <span className="font-mono text-cyan-300 bg-white/5 px-1.5 py-0.5 rounded">JOIN</span> does. They don't teach you what question you're asking the database to answer.
              </p>
              <p className="text-brand-pale text-base md:text-lg leading-relaxed mb-4">
                They show you a dashboard. They don't show you how to tell a manager what the chart means — or what to do about it.
              </p>
              <p className="text-brand-pale text-base md:text-lg leading-relaxed mb-4">
                They hand you a model. They don't teach you how a prediction earns trust, how an algorithm is chosen, or how visualization turns a result into a decision.
              </p>
              <p className="text-white text-base md:text-lg leading-relaxed font-medium">
                That's not a data problem. That's a decision problem. And it's the part nobody teaches.
              </p>
            </div>
          </Reveal>
        </div>

        {/* CHAPTER 04 — We built the thing we couldn't find */}
        <div className="mt-20 md:mt-32">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center">
              <p className="font-display italic text-cyan-300/80 text-xs md:text-sm uppercase tracking-[0.25em] mb-4">
                Chapter 04
              </p>
              <h3 className="font-display text-2xl md:text-4xl font-bold text-white leading-tight mb-6">
                We built the thing we couldn't find.
              </h3>
              <p className="text-brand-pale text-base md:text-lg leading-relaxed mb-4">
                Data Obits Institute was not built to be another course library.
              </p>
              <p className="text-brand-pale text-base md:text-lg leading-relaxed mb-4">
                It was built by people who felt that <span className="text-white font-medium">1 AM silence</span> — and decided that the next person who feels it would not have to feel it alone.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-10 max-w-2xl mx-auto relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-cyan-400/20 to-brand-blue/20 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=900"
                alt="A warm workspace where a mentor works alongside a student"
                className="relative rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.5)] border border-white/10 w-full h-[240px] md:h-[320px] object-cover rotate-[-1deg]"
              />
            </div>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-10 max-w-3xl mx-auto text-center space-y-4">
              <p className="text-white text-base md:text-lg leading-relaxed font-medium">
                We teach the business problem first. The tool is the answer, not the starting point.
              </p>
              <p className="text-brand-pale text-base md:text-lg leading-relaxed">
                Analytics, data science, machine learning, AI — they are one connected discipline, not separate silos. We force you to think like a decision-maker before you're allowed to think like a coder.
              </p>
              <p className="text-white text-base md:text-lg leading-relaxed font-medium">
                And we don't hand you a certificate. We hand you something you can defend.
              </p>
            </div>
          </Reveal>
        </div>

        {/* CHAPTER 05 — The Standard / Promises */}
        <div className="mt-20 md:mt-32">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <p className="font-display italic text-cyan-300/80 text-xs md:text-sm uppercase tracking-[0.25em] mb-4">
                Chapter 05
              </p>
              <h3 className="font-display text-2xl md:text-4xl font-bold text-white leading-tight max-w-3xl mx-auto">
                And here is what we promise in return.
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {PROMISE_CARDS.map((p, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="group relative h-full rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur p-6 md:p-7 hover:bg-white/[0.08] hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/10 rounded-full blur-2xl group-hover:bg-cyan-400/20 transition-colors pointer-events-none" />
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-cyan-400/15 border border-cyan-300/40 text-cyan-300 flex items-center justify-center mb-5">
                      {p.icon}
                    </div>
                    <p className="font-display italic text-white text-base md:text-lg leading-snug mb-5">
                      "{p.quote}"
                    </p>
                    <div className="w-10 h-px bg-cyan-400/50 mb-5" />
                    <p className="text-brand-pale text-sm leading-relaxed">
                      {p.promise}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* EPILOGUE */}
        <Reveal>
          <div ref={quoteRef} className="mt-20 md:mt-32 text-center max-w-4xl mx-auto">
            <Quote size={32} className="mx-auto text-cyan-400/60 mb-6" />
            <p className="font-display text-2xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue leading-tight mb-10 italic">
              "We don't just teach data. We engineer the thinking that makes data useful."
            </p>
            <Link
              to="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#how-it-works")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm md:text-base shadow-[0_0_25px_rgba(48,72,245,0.5)] hover:bg-blue-600 hover:scale-105 transition-all"
            >
              See how we force competence <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

/* ===================== INTRO VIDEO ===================== */
const VIDEO_URL = "/videos/doi-introduction.mp4";
const POSTER_URL = "/images/doi-video-poster.png";

const IntroVideoSection = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [playing, setPlaying] = useState(false);
  const hasVideo = Boolean(VIDEO_URL);
  const isEmbed = VIDEO_URL.includes("youtube") || VIDEO_URL.includes("vimeo");
  const isDirectFile = hasVideo && !isEmbed;

  return (
    <section id="intro-video" className="relative py-16 md:py-24 scroll-mt-24 bg-gradient-to-b from-[#EEF3FF] via-white to-[#F7F9FD] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[28rem] h-[28rem] bg-brand-blue/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[24rem] h-[24rem] bg-cyan-400/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
        <Reveal>
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
              <PlayCircle size={14} /> Watch Introduction
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">Meet Data Obits Institute</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              A quick look at how DOI works — structured pathways, hands-on practice, assessments and capstones.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative rounded-3xl overflow-hidden border border-brand-border bg-[#071735] shadow-[0_30px_80px_rgba(7,23,53,0.35)]">
            <div
              className="relative aspect-video w-full select-none"
              onContextMenu={(e) => e.preventDefault()}
            >
              {!POSTER_URL && (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(48,72,245,0.4),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(34,211,238,0.3),transparent_60%),#071735]"></div>
              )}
              {POSTER_URL && (
                <img
                  src={POSTER_URL}
                  alt="Data Obits Institute introduction poster"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  draggable={false}
                />
              )}

              {showVideo && hasVideo ? (
                isEmbed ? (
                  <iframe
                    src={VIDEO_URL}
                    title="Data Obits Institute Introduction"
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <video
                      id="doi-intro-video"
                      src={VIDEO_URL}
                      poster={POSTER_URL || undefined}
                      autoPlay
                      playsInline
                      preload="metadata"
                      controls={false}
                      controlsList="nodownload noplaybackrate noremoteplayback"
                      disablePictureInPicture
                      onContextMenu={(e) => e.preventDefault()}
                      onEnded={() => {
                        setPlaying(false);
                        setShowVideo(false);
                      }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const v = document.getElementById("doi-intro-video") as HTMLVideoElement | null;
                        if (!v) return;
                        if (v.paused) {
                          v.play();
                          setPlaying(true);
                        } else {
                          v.pause();
                          setPlaying(false);
                        }
                      }}
                      aria-label={playing ? "Pause video" : "Play video"}
                      className="absolute bottom-4 left-4 z-20 w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                    >
                      {playing ? <PauseCircle size={22} /> : <PlayCircle size={22} />}
                    </button>
                  </>
                )
              ) : (
                <div className="absolute inset-0">
                  {POSTER_URL && (
                    <img
                      src={POSTER_URL}
                      alt="Data Obits Institute introduction thumbnail"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      draggable={false}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071735]/85 via-[#071735]/40 to-[#071735]/30"></div>

                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center p-6">
                    <button
                      onClick={() => setShowVideo(true)}
                      aria-label="Play introduction video"
                      className="w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-all bg-brand-blue hover:bg-blue-600 hover:scale-110 shadow-[0_0_40px_rgba(48,72,245,0.7)]"
                    >
                      <PlayCircle size={40} className="text-white" />
                    </button>
                    <h3 className="text-white font-bold text-lg md:text-xl">Play the DOI Introduction</h3>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ===================== SCROLL-ANIMATED TIMELINE ===================== */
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
        <div className="h-full bg-gradient-to-r from-cyan-400 to-brand-blue rounded-full transition-all duration-300" style={{ width: `${progress * 100}%` }} />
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

/* ===================== WHY CHOOSE DOI CARDS DATA ===================== */
const WHY_CARDS = [
  {
    icon: <BookOpen size={24} />,
    title: "Expert-Led Courses",
    desc: "Sequential, industry-aligned pathways taught by practitioners.",
    glow: "from-blue-500/20 via-transparent to-cyan-400/10",
    accent: "text-blue-600",
  },
  {
    icon: <Code2 size={24} />,
    title: "Hands-On Practice",
    desc: "Interactive labs and practical exercises that build real muscle memory.",
    glow: "from-cyan-400/20 via-transparent to-blue-500/10",
    accent: "text-cyan-600",
  },
  {
    icon: <Award size={24} />,
    title: "Certifications",
    desc: "Verified certificates earned only after you prove real competence.",
    glow: "from-indigo-500/20 via-transparent to-cyan-400/10",
    accent: "text-indigo-600",
  },
  {
    icon: <Rocket size={24} />,
    title: "Real-World Projects",
    desc: "Build a portfolio of capstones you can defend in any interview.",
    glow: "from-purple-500/20 via-transparent to-blue-500/10",
    accent: "text-purple-600",
  },
];

const WhyCard = ({ f }: { f: typeof WHY_CARDS[number] }) => (
  <div className="group relative bg-white rounded-2xl p-6 h-full border border-brand-border shadow-[0_10px_35px_rgba(7,23,53,0.06)] hover:shadow-[0_18px_50px_rgba(48,72,245,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
    <div className={`absolute inset-0 bg-gradient-to-br ${f.glow} opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none`}></div>
    <div className="relative z-10">
      <div className={`w-12 h-12 rounded-xl bg-brand-pale ${f.accent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        {f.icon}
      </div>
      <h3 className="font-bold text-brand-navy mb-2">{f.title}</h3>
      <p className="text-sm text-brand-muted leading-relaxed">{f.desc}</p>
    </div>
  </div>
);

/* ===================== MAIN ===================== */
export default function LandingPage() {
  const navigate = useNavigate();
  const [topCourses, setTopCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const scrollToSection = (hash: string) => {
    const el = document.querySelector(hash);
    if (!el) return;
    const navOffset = scrolled ? 72 : 84;
    const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: "smooth" });
    setMobileMenu(false);
  };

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
      const backendHost = hostname === "localhost" || hostname === "127.0.0.1"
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
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button onClick={() => setSelectedCourse(null)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors">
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
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "h-14 md:h-16 bg-[#071735]/90 backdrop-blur-xl border-b border-cyan-400/30 shadow-[0_4px_30px_rgba(34,211,238,0.15)]"
          : "h-16 md:h-20 bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg md:text-xl font-bold text-white">
            <img src="/logo.png" alt="Data Obits Institute" className="w-8 h-8 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
            Data Obits <span className="font-normal text-brand-pale text-xs md:text-sm mt-1 md:mt-2">Institute</span>
          </Link>

          <div className="hidden md:flex gap-8 text-sm font-medium text-white/90">
            <button onClick={() => scrollToSection("#hero")} className="text-cyan-300 border-b-2 border-cyan-300 pb-1">Home</button>
            <button onClick={() => scrollToSection("#courses")} className="hover:text-cyan-300 transition-colors">Courses</button>
            <button onClick={() => scrollToSection("#how-it-works")} className="hover:text-cyan-300 transition-colors">How It Works</button>
            <button onClick={() => scrollToSection("#about")} className="hover:text-cyan-300 transition-colors">Why Us</button>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors">Login</Link>
            <Link to="/register" className="px-4 py-2 text-sm font-bold text-white bg-brand-blue rounded-lg hover:bg-blue-600 transition-colors shadow-[0_0_18px_rgba(48,72,245,0.5)]">Register</Link>
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setMobileMenu(v => !v)} aria-label="Toggle menu">
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-[#071735]/95 backdrop-blur-xl border-b border-cyan-400/20 px-4 pb-4">
            <div className="flex flex-col gap-3 py-3 text-sm font-medium text-white">
              <button onClick={() => scrollToSection("#hero")} className="py-2 text-left">Home</button>
              <button onClick={() => scrollToSection("#courses")} className="py-2 text-left">Courses</button>
              <button onClick={() => scrollToSection("#how-it-works")} className="py-2 text-left">How It Works</button>
              <button onClick={() => scrollToSection("#about")} className="py-2 text-left">Why Us</button>
              <button onClick={() => scrollToSection("#intro-video")} className="py-2 text-left">Watch Introduction</button>
            </div>
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1 text-center py-2.5 text-sm font-medium text-white border border-white/25 rounded-lg">Login</Link>
              <Link to="/register" className="flex-1 text-center py-2.5 text-sm font-bold text-white bg-brand-blue rounded-lg">Register</Link>
            </div>
          </div>
        )}
      </nav>

      {/* ============ HERO ============ */}
      <section id="hero" className="relative w-full min-h-[620px] md:min-h-[780px] flex items-center bg-[#071735] overflow-hidden pt-20 scroll-mt-24">
        <ParticleField />
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-brand-blue/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-[32rem] h-[32rem] bg-cyan-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }}></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,23,53,0.9)_100%)]"></div>
        </div>

        <div className="relative z-20 mx-auto max-w-7xl w-full px-4 md:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-cyan-300/30 px-3 md:px-4 py-1.5 text-[10px] md:text-xs font-bold uppercase tracking-widest text-cyan-300 mb-5 shadow-[0_0_18px_rgba(34,211,238,0.25)]">
                <GraduationCap size={14} /> Learn • Practice • Achieve
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05] mb-3">
                <span className="text-white block">Data Obits Institute</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue block">Unlock Opportunities.</span>
              </h1>
              <p className="text-brand-pale/70 text-sm md:text-base font-medium tracking-wide mb-8">
                Where Data Meets Possibility.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link to="/register" className="inline-flex items-center justify-center px-6 py-3 text-sm md:text-base font-bold text-white bg-brand-blue rounded-xl shadow-[0_0_25px_rgba(48,72,245,0.5)] hover:bg-blue-600 hover:scale-105 transition-all">
                  Explore Courses <ArrowRight size={18} className="ml-2" />
                </Link>
                <button onClick={() => scrollToSection("#intro-video")} className="inline-flex items-center justify-center px-6 py-3 text-sm md:text-base font-bold text-white border border-white/25 rounded-xl hover:bg-white/10 transition-all">
                  <PlayCircle size={18} className="mr-2" /> Watch Introduction
                </button>
              </div>
            </div>

            <div className="relative h-[320px] md:h-[440px] flex items-center justify-center">
              <div className="absolute w-[110%] h-[75%] rounded-[50%] border-2 border-cyan-400/40 rotate-[-12deg] shadow-[0_0_30px_rgba(34,211,238,0.4)] z-0"></div>
              <div className="absolute w-[95%] h-[60%] rounded-[50%] border border-brand-blue/50 rotate-[18deg] z-0"></div>

              <HeroFloatingIcons />

              <div className="relative z-20 w-full flex items-center justify-center animate-[heroFloat_6s_ease-in-out_infinite]">
                <img src="/images/doi-hero-dashboard.png" alt="Data Obits Institute student dashboard on a laptop" className="w-full max-w-[520px] h-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]" />
              </div>
            </div>
          </div>

          <BrandSignature />
        </div>
      </section>

      {/* ============ SOFT TRANSITION BAND ============ */}
      <div className="relative h-24 -mt-1 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#071735] via-[#0B1B3A] to-[#EEF3FF]"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-40 bg-brand-blue/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/3 w-96 h-40 bg-cyan-400/25 rounded-full blur-3xl"></div>
        </div>
      </div>

      {/* ============ TECH MARQUEE ============ */}
      <TechMarquee />

      {/* ============ THE REAL PROBLEM — STORY SECTION ============ */}
      <ProblemStorySection />

      {/* ============ WHY DOI — DESKTOP MARQUEE / MOBILE REVEAL ============ */}
      <section className="relative mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-80 h-80 bg-brand-blue/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
        </div>

        <Reveal>
          <div className="relative z-10 text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
              <ShieldCheck size={14} /> Why Learn With Data Obits Institute?
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">The Data Obits Standard</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              We don't just hand you videos. We engineer competence through structure, rigour and real projects.
            </p>
          </div>
        </Reveal>

        {/* DESKTOP: infinite horizontal marquee */}
        <div className="hidden md:block relative z-10 overflow-hidden">
          <div className="flex whitespace-nowrap gap-6">
            <div className="flex gap-6 shrink-0" style={{ animation: `marquee-normal 36s linear infinite` }}>
              {[...WHY_CARDS, ...WHY_CARDS].map((f, i) => (
                <div key={`${f.title}-desk-${i}`} className="w-[280px] shrink-0">
                  <WhyCard f={f} />
                </div>
              ))}
            </div>
            <div className="flex gap-6 shrink-0" style={{ animation: `marquee-normal 36s linear infinite` }} aria-hidden="true">
              {[...WHY_CARDS, ...WHY_CARDS].map((f, i) => (
                <div key={`${f.title}-desk-dup-${i}`} className="w-[280px] shrink-0">
                  <WhyCard f={f} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE: Reveal (reliable, scrolls into view) */}
        <div className="md:hidden relative z-10 grid grid-cols-1 gap-6">
          {WHY_CARDS.map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <WhyCard f={f} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ INTRO VIDEO ============ */}
      <IntroVideoSection />

      {/* ============ LEARNING PATHWAYS ============ */}
      <section id="how-it-works" className="bg-white py-16 md:py-24 relative z-20 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">Learning Pathways</h2>
              <p className="text-brand-muted max-w-2xl mx-auto">Choose the pathway that matches your career goal.</p>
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

      {/* ============ ROADMAP ============ */}
      <section className="bg-[#071735] py-16 md:py-24 relative z-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">Your Roadmap to Competence</h2>
              <p className="text-brand-pale max-w-2xl mx-auto">
                We don't just hand you content. We guide you through a structured, five-stage transformation.
              </p>
            </div>
          </Reveal>
          <JourneyTimeline />
        </div>
      </section>

      {/* ============ INSIDE THE PLATFORM ============ */}
      <section className="relative bg-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
                <Layers size={14} /> Inside the Platform
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">Learn on a Real Data Platform</h2>
              <p className="text-brand-muted max-w-2xl mx-auto">
                Lessons, dashboards, assessments and projects — all in one place.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Reveal className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#071735] via-[#0B1B3A] to-[#0F2660] p-8 flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300 shadow-[0_20px_60px_rgba(7,23,53,0.35)]">
                <div className="absolute inset-0 opacity-40 pointer-events-none">
                  <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl group-hover:bg-cyan-400/30 transition-colors"></div>
                  <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-blue/25 rounded-full blur-3xl"></div>
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-cyan-400/15 border border-cyan-300/40 text-cyan-300 flex items-center justify-center mb-4">
                    <BookOpen size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Interactive Lessons</h3>
                  <p className="text-brand-pale text-sm leading-relaxed max-w-md">
                    Structured content with videos, text, downloads and practice blocks — sequential and distraction-free.
                  </p>
                </div>
                <div className="relative z-10 mt-8 flex items-center gap-2 text-cyan-300 text-xs font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> Sequential unlocking
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <BarChart3 size={22} />, title: "Progress Dashboard", desc: "Track completion, milestones and pathway analytics at a glance.", from: "from-blue-500/15", to: "to-cyan-400/10", text: "text-blue-600", accent: "#3b82f6" },
                { icon: <CheckCircle size={22} />, title: "Rigorous Assessments", desc: "Pass assessments to unlock the next module. No skipping.", from: "from-indigo-500/15", to: "to-blue-500/10", text: "text-indigo-600", accent: "#22d3ee" },
                { icon: <Briefcase size={22} />, title: "Capstone Projects", desc: "Submit real projects and receive grades to unlock certificates.", from: "from-purple-500/15", to: "to-blue-500/10", text: "text-purple-600", accent: "#a78bfa" },
                { icon: <Layers size={22} />, title: "Resource Library", desc: "Downloadable materials, references and supplementary assets.", from: "from-cyan-500/15", to: "to-indigo-500/10", text: "text-cyan-600", accent: "#3048f5" },
              ].map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <div
                    className="auto-neon-border group relative h-full rounded-2xl p-6 bg-white border border-brand-border shadow-[0_10px_35px_rgba(7,23,53,0.06)] hover:shadow-[0_18px_50px_rgba(48,72,245,0.16)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                    style={{ ["--accent" as any]: s.accent }}
                  >
                    <span className="rainbow-ring-wrap" aria-hidden="true" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${s.from} ${s.to} opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none`}></div>
                    <div className="relative z-10">
                      <div className={`w-11 h-11 rounded-xl bg-brand-pale ${s.text} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        {s.icon}
                      </div>
                      <h3 className="font-bold text-brand-navy mb-1.5">{s.title}</h3>
                      <p className="text-xs text-brand-muted leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURED PATHWAYS ============ */}
      <section id="courses" className="relative mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
        </div>

        <Reveal>
          <div className="relative z-10 text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-3">
              Featured Pathways
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy">Start Your Journey</h2>
            <p className="text-brand-muted mt-3 max-w-xl mx-auto">
              Explore our most recently added industry-aligned courses. Click any course to begin.
            </p>
          </div>
        </Reveal>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-brand-blue" size={32} />
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {topCourses.map((course, idx) => (
              <Reveal key={course.id} delay={idx * 150}>
                <div
                  onClick={() => handleCourseClick(course)}
                  className="card group cursor-pointer hover:-translate-y-2 transition-all duration-300 border border-brand-border shadow-[0_10px_35px_rgba(7,23,53,0.06)] hover:shadow-[0_20px_55px_rgba(48,72,245,0.18)] bg-white p-0 flex flex-col overflow-hidden h-full"
                >
                  <div className="h-48 relative overflow-hidden bg-gray-200">
                    <img src={getImageUrl(course, idx)} alt={course.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deepNavy/60 via-transparent to-transparent opacity-80"></div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-brand-navy mb-3 line-clamp-2 group-hover:text-brand-blue transition-colors">{course.title}</h3>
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

        <div className="relative z-10 flex justify-center mt-10 md:mt-14">
          <Link to="/login" className="group inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-brand-border shadow-[0_10px_35px_rgba(7,23,53,0.08)] hover:border-brand-blue/50 hover:shadow-[0_16px_45px_rgba(48,72,245,0.2)] hover:-translate-y-0.5 transition-all">
            <span className="text-sm font-bold text-brand-navy group-hover:text-brand-blue transition-colors">View All Courses</span>
            <span className="w-8 h-8 rounded-full bg-brand-pale text-brand-blue flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="bg-[#071735] py-16 md:py-24 relative z-20 overflow-hidden scroll-mt-24">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">Why Choose Data Obits Institute?</h2>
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
            <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">What Our Students Say</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">Don't just take our word for it. Here is what the Data Obits community is saying.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Chidi O.", role: "Junior Data Analyst", seed: "Chidi", bg: "b6e3f4", text: "I came in knowing Excel and nothing else. The analytics pathway walked me from cleaning messy sales data to building my first dashboard — and the capstone is what got me my first interview." },
            { name: "Aisha M.", role: "Data Analytics Career Switcher", seed: "Aisha", bg: "ffd5dc", text: "I was switching from a non-tech role and terrified of SQL. The strict unlocking forced me to master the basics before moving on. I now query databases with confidence and read data like a story." },
            { name: "Tunde A.", role: "Business Intelligence Analyst", seed: "Tunde", bg: "c0aede", text: "The visualization and dashboarding modules changed how I present insights. I moved from sending spreadsheets to leading weekly analytics reviews at work — and the mentorship made the difference." },
          ].map((testimonial, i) => (
            <Reveal key={i} delay={i * 150}>
              <div className="card p-6 bg-brand-pale/30 border border-brand-border rounded-2xl relative h-full hover:shadow-lg transition-shadow">
                <Quote className="text-brand-blue/20 absolute top-6 right-6" size={48} />
                <div className="flex text-yellow-400 mb-4">
                  <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
                </div>
                <p className="text-sm text-brand-text leading-relaxed mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${testimonial.seed}&backgroundColor=${testimonial.bg}`} alt={testimonial.name} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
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
            <Link to="/register" className="btn-primary py-3 px-8 text-base md:text-lg shadow-lg shadow-brand-blue/30 inline-flex items-center gap-2 rounded-xl bg-brand-blue hover:bg-blue-600 hover:scale-105 transition-all">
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
                <a href="https://www.facebook.com/share/1GEar4er9o/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-brand-blue transition-colors" title="Facebook">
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
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes iconFloat {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(-14px) translateX(6px) rotate(4deg); }
        }
        html { scroll-behavior: smooth; }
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
