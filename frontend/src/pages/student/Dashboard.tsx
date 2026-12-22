import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { 
  BookOpen, CheckCircle, Trophy, PlayCircle, Clock, 
  AlertCircle, ArrowRight, ShieldCheck, Shield, Flame, FolderOpen, 
  ClipboardList, Target, Zap, Quote, Library, Sparkles, Search, BarChart, Code,
  FileUp, ClipboardCheck, Database, BarChart2, BarChart3, Code2,
  Brain, Network, Cloud, Cpu
} from "lucide-react";

// --- MOTIVATIONAL QUOTES ---
const MOTIVATIONAL_QUOTES = [
  { text: "The goal is to turn data into information, and information into insight.", author: "Carly Fiorina" },
  { text: "Without data, you're just another person with an opinion.", author: "W. Edwards Deming" },
  { text: "Data is the new oil. It's valuable, but if unrefined it cannot really be used.", author: "Clive Humby" },
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "Excellence is not a destination; it is a continuous journey that never ends.", author: "Brian Tracy" }
];

// --- SKELETON COMPONENTS ---
const SkeletonStatCard = () => (
  <div className="card flex flex-col items-start gap-2 md:gap-3 border-l-4 border-l-gray-200 p-4 animate-pulse">
    <div className="p-2 bg-gray-200 rounded-full w-8 h-8"></div>
    <div className="w-full">
      <div className="h-2 bg-gray-200 rounded w-1/2 mb-2"></div>
      <div className="h-6 bg-gray-200 rounded w-1/3"></div>
    </div>
  </div>
);

const SkeletonCourseCard = () => (
  <div className="card flex flex-col justify-between p-4 animate-pulse border border-gray-200">
    <div className="flex items-start gap-3 mb-6">
      <div className="p-2 bg-gray-200 rounded-lg w-8 h-8"></div>
      <div className="flex-1">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-2 bg-gray-200 rounded w-1/4"></div>
      </div>
    </div>
    <div>
      <div className="flex justify-between items-end mb-2">
        <div className="h-2 bg-gray-200 rounded w-16"></div>
        <div className="h-3 bg-gray-200 rounded w-8"></div>
      </div>
      <div className="flex items-end gap-1 h-6 w-full">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex-1 bg-gray-200 rounded-t-sm" style={{ height: `${Math.max(20, (i + 1) * 10)}%` }}></div>
        ))}
      </div>
    </div>
  </div>
);

const SkeletonCommandCenter = () => (
  <div className="grid grid-cols-2 gap-3 animate-pulse">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="card flex flex-col items-center justify-center gap-3 p-4 md:p-5 bg-gray-50/50">
        <div className="p-3 bg-gray-200 rounded-full w-12 h-12"></div>
        <div className="h-3 bg-gray-200 rounded w-16"></div>
      </div>
    ))}
  </div>
);

const SkeletonRecentActivity = () => (
  <div className="card p-0 overflow-hidden animate-pulse">
    <div className="divide-y divide-gray-100">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="p-4 flex gap-3">
          <div className="w-6 h-6 rounded-full bg-gray-200 flex-shrink-0"></div>
          <div className="flex-1">
            <div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-2 bg-gray-200 rounded w-1/3"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ===================== HERO FLOATING ICONS (matches landing page) ===================== */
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
    className={`absolute z-30 pointer-events-none ${className}`}
    style={{
      animation: `iconFloat ${duration}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
    }}
  >
    <div className="relative p-2 rounded-xl bg-white/10 border border-cyan-300/40 backdrop-blur-md shadow-[0_0_18px_rgba(34,211,238,0.45)]">
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400/20 to-brand-blue/20 opacity-60"></div>
      <div className="relative z-10">{children}</div>
    </div>
  </div>
);

const HeroFloatingIcons = () => (
  <>
    {/* Desktop: 8 icons around the hero image */}
    <div className="hidden md:block">
      <FloatingIcon className="top-[8%] left-[12%]" delay={0} duration={9}>
        <PythonMark size={20} />
      </FloatingIcon>
      <FloatingIcon className="top-[14%] right-[12%]" delay={1.2} duration={11}>
        <Database size={18} className="text-cyan-300" />
      </FloatingIcon>
      <FloatingIcon className="top-[36%] left-[6%]" delay={2.4} duration={10}>
        <Brain size={18} className="text-blue-300" />
      </FloatingIcon>
      <FloatingIcon className="top-[40%] right-[6%]" delay={0.8} duration={12}>
        <BarChart3 size={18} className="text-cyan-300" />
      </FloatingIcon>
      <FloatingIcon className="bottom-[26%] left-[14%]" delay={1.8} duration={11}>
        <Network size={18} className="text-indigo-300" />
      </FloatingIcon>
      <FloatingIcon className="bottom-[28%] right-[14%]" delay={2.8} duration={9}>
        <Cloud size={18} className="text-cyan-300" />
      </FloatingIcon>
      <FloatingIcon className="bottom-[6%] left-[32%]" delay={3.4} duration={13}>
        <Cpu size={18} className="text-blue-300" />
      </FloatingIcon>
      <FloatingIcon className="bottom-[8%] right-[32%]" delay={4.0} duration={10}>
        <Shield size={18} className="text-cyan-300" />
      </FloatingIcon>
    </div>

    {/* Mobile: 4 compact icons */}
    <div className="md:hidden">
      <FloatingIcon className="top-[2%] left-[4%]" delay={0} duration={9}>
        <PythonMark size={16} />
      </FloatingIcon>
      <FloatingIcon className="top-[0%] right-[4%]" delay={1.4} duration={11}>
        <Database size={16} className="text-cyan-300" />
      </FloatingIcon>
      <FloatingIcon className="top-[34%] left-[1%]" delay={2.2} duration={10}>
        <Brain size={16} className="text-blue-300" />
      </FloatingIcon>
      <FloatingIcon className="top-[32%] right-[1%]" delay={0.9} duration={12}>
        <BarChart3 size={16} className="text-cyan-300" />
      </FloatingIcon>
    </div>
  </>
);

/* ===================== HELPERS ===================== */
const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

const getStreakDays = (activity: any[]): number => {
  if (!activity || activity.length === 0) return 0;
  const days = new Set<string>();
  activity.forEach((a) => {
    if (!a?.date) return;
    const d = new Date(a.date);
    days.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
  });
  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  // Allow streak to count today or yesterday as the last active day
  const todayKey = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
  if (!days.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
    const yKey = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
    if (!days.has(yKey)) return 0;
  }
  while (true) {
    const key = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
    if (days.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
};

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState(false);
  const [quote, setQuote] = useState(MOTIVATIONAL_QUOTES[0]);

  useEffect(() => {
    api.get('/dashboard/')
      .then(res => setData(res.data))
      .catch(err => {
        console.error("Dashboard API Error:", err);
        setError(true);
      });

    const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
    setQuote(MOTIVATIONAL_QUOTES[randomIndex]);
  }, []);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Unable to load dashboard</h2>
        <p className="text-brand-muted mb-4">There was an error connecting to the server.</p>
      </div>
    );
  }

  // --- SKELETON LOADING STATE ---
  if (!data) {
    return (
      <div className="fade-in max-w-[1500px] mx-auto pb-12">
        <div className="relative mb-8 rounded-2xl overflow-hidden bg-gray-200 border border-gray-300 min-h-[280px] md:min-h-[320px] flex flex-col md:flex-row animate-pulse">
          <div className="relative z-20 p-6 md:p-12 md:w-3/5 flex flex-col justify-center">
            <div className="h-6 bg-gray-300 rounded-full w-32 mb-4"></div>
            <div className="h-10 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-4/6"></div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-8">
          {[...Array(6)].map((_, i) => (
            <SkeletonStatCard key={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="h-6 bg-gray-200 rounded w-48 mb-4 animate-pulse"></div>
              <div className="card bg-gray-100 border-0 p-6 md:p-8 shadow-sm flex flex-col md:flex-row justify-between items-center animate-pulse min-h-[200px]">
                <div className="md:w-2/3 mb-6 md:mb-0">
                  <div className="h-8 bg-gray-300 rounded w-2/3 mb-4"></div>
                  <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-5/6 mb-6"></div>
                  <div className="h-10 bg-gray-300 rounded w-32"></div>
                </div>
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-8 border-gray-300 flex items-center justify-center">
                  <div className="w-12 h-4 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>

            <div>
              <div className="h-6 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <SkeletonCourseCard key={i} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="h-6 bg-gray-200 rounded w-40 mb-4 animate-pulse"></div>
              <SkeletonCommandCenter />
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gray-200 p-6 md:p-8 flex flex-col items-center justify-center text-center min-h-[220px] animate-pulse">
              <div className="w-8 h-8 bg-gray-300 rounded-full mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6 mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-4/6 mb-6"></div>
              <div className="h-3 bg-gray-300 rounded w-24"></div>
            </div>

            <div>
              <div className="h-6 bg-gray-200 rounded w-36 mb-4 animate-pulse"></div>
              <SkeletonRecentActivity />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- DYNAMIC "CONTINUE LEARNING" LOGIC ---
  let activeCourse = null;
  let highestProgress = -1;

  if (data.enrolled_courses && data.enrolled_courses.length > 0) {
    data.enrolled_courses.forEach((c: any) => {
      if (c.progress > highestProgress && c.progress < 100) {
        highestProgress = c.progress;
        activeCourse = c;
      }
    });
    if (!activeCourse) activeCourse = data.enrolled_courses[0];
  }

  const primaryProgress = activeCourse?.progress || 0;
  const circleCircumference = 251.2;
  const strokeOffset = circleCircumference - (primaryProgress / 100) * circleCircumference;

  const firstName = data.full_name?.split(" ")[0] || data.username;
  const greeting = getGreeting();
  const streak = getStreakDays(data.recent_activity || []);

  return (
    <div className="fade-in max-w-[1500px] mx-auto pb-12">
      
      {/* EMAIL VERIFICATION BANNER */}
      {data.is_verified === false && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 shadow-sm animate-fade-in">
          <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-xl">⚠️</span>
          </div>
          <div className="flex-1">
            <p className="font-bold text-amber-800 text-sm">Please verify your email</p>
            <p className="text-xs text-amber-700 mt-0.5">
              We sent a verification link to <strong>{data.email}</strong>. Please check your inbox.
            </p>
          </div>
          <button
            onClick={async () => {
              try {
                await api.post('/auth/resend-verification/');
                alert("Verification email sent! Check your Inbox.");
              } catch (err) {
                alert("Failed to send. Try again.");
              }
            }}
            className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shadow-sm hover:shadow-md transition-all"
          >
            Resend Email
          </button>
        </div>
      )}

      {/* ==================================================== */}
      {/* HERO HEADER                                           */}
      {/* ==================================================== */}
      <div className="relative mb-8 rounded-2xl overflow-hidden bg-[#071735] border border-cyan-400/20 shadow-[0_0_40px_rgba(48,72,245,0.2)] flex flex-col md:flex-row min-h-[380px] md:min-h-[420px]">

        {/* Ambient glows */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] bg-brand-blue/25 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-[24rem] h-[24rem] bg-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }}></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,23,53,0.9)_100%)]"></div>
        </div>

        {/* Left: Text content */}
        <div className="relative z-20 p-6 md:p-12 md:w-3/5 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-cyan-300/30 px-3 py-1.5 text-[10px] md:text-xs font-bold uppercase tracking-widest text-cyan-300 w-fit shadow-[0_0_18px_rgba(34,211,238,0.25)]">
              <Flame size={14} className="text-orange-400 animate-pulse" /> Learning Overview
            </div>
            {streak >= 2 && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 backdrop-blur border border-orange-400/40 px-3 py-1.5 text-[10px] md:text-xs font-bold uppercase tracking-widest text-orange-300 w-fit shadow-[0_0_18px_rgba(251,146,60,0.25)]">
                <Flame size={14} className="text-orange-400" /> {streak}-day streak
              </div>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Welcome back{" "}
            <span
              className="inline-block origin-[70%_70%]"
              style={{ animation: "waveHand 1.6s ease-in-out infinite" }}
            >
              👋
            </span>
            , <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue">
              {firstName}
            </span>
          </h1>

          <p className="text-brand-pale text-sm leading-relaxed mb-6 max-w-lg">
            You are making excellent progress. You've mastered <strong className="text-white">{data.completed_lessons_count} lessons</strong> and are currently ranked in the top tier of your cohort with an overall completion rate of <strong className="text-white">{data.overall_progress}%</strong>.
          </p>

          {activeCourse && (
            <Link
              to={`/app/courses/${activeCourse.slug}`}
              className="inline-flex items-center gap-2 w-fit rounded-full bg-white/10 hover:bg-white/20 backdrop-blur border border-cyan-300/30 px-4 py-2 text-xs md:text-sm font-bold text-white transition-all group"
            >
              <span className="text-cyan-300">Up next:</span>
              <span className="truncate max-w-[200px] md:max-w-[280px]">{activeCourse.title}</span>
              <ArrowRight size={14} className="text-cyan-300 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        {/* Right: hero image + orbital rings + floating icons
            Mobile: image is pulled upward so the top sits behind the paragraph.
            Desktop: unchanged layout. */}
        <div className="relative z-20 md:w-2/5 h-[320px] md:h-auto flex items-center justify-center p-6 md:p-8 -mt-24 md:mt-0">
          {/* Orbital rings */}
          <div className="absolute w-[80%] h-[60%] rounded-[50%] border-2 border-cyan-400/40 rotate-[-12deg] shadow-[0_0_25px_rgba(34,211,238,0.5)] z-10"></div>
          <div className="absolute w-[70%] h-[45%] rounded-[50%] border border-brand-blue/50 rotate-[18deg] z-10"></div>

          {/* Floating icons */}
          <HeroFloatingIcons />

          {/* Hero image */}
          <div className="relative z-20 w-full flex items-center justify-center animate-[heroFloat_6s_ease-in-out_infinite]">
            <img
              src="/images/doi-hero-dashboard.png"
              alt="Data Obits Institute student dashboard on a laptop"
              className="w-full max-w-[340px] h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)]"
            />
          </div>

          {/* Orbital ring front segment */}
          <div className="absolute w-[80%] h-[60%] rounded-[50%] -rotate-12 border-2 border-transparent border-b-cyan-300/85 border-l-cyan-400/70 shadow-[0_0_22px_rgba(34,211,238,0.65)] z-30 pointer-events-none"></div>
        </div>
      </div>

      {/* ==================================================== */}
      {/* 6 SUMMARY CARDS */}
      {/* ==================================================== */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-8">
        <div className="card card-hover stagger-item flex flex-col items-start gap-2 md:gap-3 border-l-4 border-l-brand-blue p-4 group" style={{ animationDelay: '0.1s' }}>
          <div className="p-2 bg-brand-pale rounded-full text-brand-blue group-hover:scale-110 transition-transform duration-300"><BookOpen size={18}/></div>
          <div>
            <h3 className="text-[10px] md:text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Courses</h3>
            <p className="text-xl md:text-2xl font-bold text-brand-navy">{data.enrolled_courses?.length || 0}</p>
          </div>
        </div>

        <div className="card card-hover stagger-item flex flex-col items-start gap-2 md:gap-3 border-l-4 border-l-green-500 p-4 group" style={{ animationDelay: '0.15s' }}>
          <div className="p-2 bg-green-50 rounded-full text-green-600 group-hover:scale-110 transition-transform duration-300"><CheckCircle size={18}/></div>
          <div>
            <h3 className="text-[10px] md:text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Lessons</h3>
            <p className="text-xl md:text-2xl font-bold text-brand-navy">{data.completed_lessons_count || 0}</p>
          </div>
        </div>

        <div className="card card-hover stagger-item flex flex-col items-start gap-2 md:gap-3 border-l-4 border-l-purple-500 p-4 group" style={{ animationDelay: '0.2s' }}>
          <div className="p-2 bg-purple-50 rounded-full text-purple-600 group-hover:scale-110 transition-transform duration-300"><PlayCircle size={18}/></div>
          <div>
            <h3 className="text-[10px] md:text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Progress</h3>
            <p className="text-xl md:text-2xl font-bold text-brand-navy">{data.overall_progress || 0}%</p>
          </div>
        </div>

        <div className="card card-hover stagger-item flex flex-col items-start gap-2 md:gap-3 border-l-4 border-l-orange-500 p-4 group" style={{ animationDelay: '0.25s' }}>
          <div className="p-2 bg-orange-50 rounded-full text-orange-600 group-hover:scale-110 transition-transform duration-300"><Trophy size={18}/></div>
          <div>
            <h3 className="text-[10px] md:text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Certificates</h3>
            <p className="text-xl md:text-2xl font-bold text-brand-navy">{data.certificate_count || 0}</p>
          </div>
        </div>

        <div className="card card-hover stagger-item flex flex-col items-start gap-2 md:gap-3 border-l-4 border-l-pink-500 p-4 group" style={{ animationDelay: '0.3s' }}>
          <div className="p-2 bg-pink-50 rounded-full text-pink-600 group-hover:scale-110 transition-transform duration-300"><ClipboardCheck size={18}/></div>
          <div>
            <h3 className="text-[10px] md:text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Assessments</h3>
            <p className="text-xl md:text-2xl font-bold text-brand-navy">{data.assessment_count || 0}</p>
          </div>
        </div>

        <div className="card card-hover stagger-item flex flex-col items-start gap-2 md:gap-3 border-l-4 border-l-indigo-500 p-4 group" style={{ animationDelay: '0.35s' }}>
          <div className="p-2 bg-indigo-50 rounded-full text-indigo-600 group-hover:scale-110 transition-transform duration-300"><FileUp size={18}/></div>
          <div>
            <h3 className="text-[10px] md:text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Capstones</h3>
            <p className="text-xl md:text-2xl font-bold text-brand-navy">{data.capstone_count || 0}</p>
          </div>
        </div>
      </div>
      
      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        <div className="lg:col-span-2 space-y-8">
          
          <div className="stagger-item" style={{ animationDelay: '0.5s' }}>
            <h3 className="text-lg md:text-xl font-bold mb-4 text-brand-navy">Pick up where you left off</h3>
            {activeCourse ? (
              <div className="card bg-brand-navy border-0 relative overflow-hidden p-6 md:p-8 shadow-lg flex flex-col md:flex-row justify-between items-center group">
                <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-brand-blue/20 to-transparent"></div>
                
                <div className="relative z-10 md:w-2/3 mb-6 md:mb-0">
                  <h4 className="font-bold text-xl md:text-2xl mb-2 text-white">{activeCourse.title}</h4>
                  <p className="text-brand-pale text-xs md:text-sm mb-6 max-w-md">
                    Review your latest module, complete pending exercises, and keep building your practical data portfolio.
                  </p>
                  <Link to={`/app/courses/${activeCourse.slug}`} className="btn-primary py-2 px-5 text-sm inline-flex items-center gap-2 relative z-10">
                    Resume Course <ArrowRight size={16}/>
                  </Link>
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center">
                  <svg className="w-24 h-24 md:w-32 md:h-32 transform -rotate-90">
                    <circle cx="50%" cy="50%" r="40%" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                    <circle 
                      cx="50%" cy="50%" r="40%" 
                      stroke="#3048F5" 
                      strokeWidth="8" 
                      fill="none" 
                      strokeDasharray="251.2" 
                      strokeDashoffset={strokeOffset} 
                      strokeLinecap="round" 
                      className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(48,72,245,0.8)]" 
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg md:text-2xl font-bold text-white">{primaryProgress}%</span>
                    <span className="text-[8px] md:text-[10px] text-brand-pale uppercase tracking-wider">Complete</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card text-center p-8 border-dashed border-2">
                <p className="text-brand-muted mb-4">You are not enrolled in any courses yet.</p>
                <Link to="/app/courses" className="btn-primary">Explore Catalogue</Link>
              </div>
            )}
          </div>

          <div className="stagger-item" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-lg md:text-xl font-bold mb-4 text-brand-navy">My Courses</h3>
            {data.enrolled_courses?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.enrolled_courses.map((course: any, idx: number) => {
                  const isPrimary = idx === 0;
                  return (
                    <Link 
                      to={`/app/courses/${course.slug}`} 
                      key={course.id} 
                      className="card card-hover flex flex-col justify-between group"
                    >
                      <div className="flex items-start gap-3 mb-6">
                        <div className={`p-2 rounded-lg ${isPrimary ? 'bg-brand-pale text-brand-blue' : 'bg-gray-100 text-gray-600'} group-hover:scale-110 transition-transform duration-300`}><BookOpen size={18}/></div>
                        <div>
                          <h4 className="font-bold text-brand-navy text-sm group-hover:text-brand-blue transition-colors line-clamp-1">{course.title}</h4>
                          <p className="text-[10px] text-brand-muted mt-1">{course.progress >= 100 ? "Completed" : "In Progress"}</p>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-[10px] font-bold text-brand-muted uppercase">Progress</span>
                          <span className={`text-xs font-bold ${isPrimary ? 'text-brand-blue' : 'text-brand-navy'}`}>{course.progress || 0}%</span>
                        </div>
                        <div className="flex items-end gap-1 h-6 w-full">
                          {[...Array(10)].map((_, i) => {
                             const threshold = (i + 1) * 10;
                             const isFilled = (course.progress || 0) >= threshold;
                             return (
                               <div key={i} className={`flex-1 rounded-t-sm transition-all duration-500 ${isFilled ? (isPrimary ? 'bg-brand-blue' : 'bg-gray-400') : 'bg-gray-100'}`} style={{ height: `${Math.max(20, threshold)}%` }}></div>
                             );
                          })}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
               <p className="text-sm text-brand-muted">No enrolled courses.</p>
            )}
          </div>

          <div className="stagger-item" style={{ animationDelay: '0.7s' }}>
            <h3 className="text-lg md:text-xl font-bold mb-4 text-brand-navy">The Data Hero's Journey</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative rounded-xl overflow-hidden border-4 border-brand-navy shadow-lg group h-64">
                <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600" alt="Messy Spreadsheets" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-90"></div>
                <div className="absolute top-0 left-0 bg-brand-navy text-white text-[10px] font-black px-2 py-1 uppercase tracking-widest">Issue #1</div>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-xs font-black text-white bg-brand-navy/90 p-2 border border-white/20 rounded">Drowning in messy spreadsheets and chaotic data.</p>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden border-4 border-brand-navy shadow-lg group h-64">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600" alt="Data Analysis Dashboard" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-transparent opacity-90"></div>
                <div className="absolute top-0 left-0 bg-white text-brand-navy text-[10px] font-black px-2 py-1 uppercase tracking-widest">Level Up</div>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-xs font-black text-white bg-brand-blue/90 p-2 border border-white/20 rounded">Unlocking the power of analysis through the Data Obits portal.</p>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden border-4 border-brand-navy shadow-lg group h-64">
                <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600" alt="Successful Professional" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-90"></div>
                <div className="absolute top-0 right-0 bg-yellow-400 text-brand-navy text-[10px] font-black px-2 py-1 uppercase tracking-widest">Victory</div>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-xs font-black text-white bg-brand-navy/90 p-2 border border-white/20 rounded">Mastering data to build a successful, future-proof career.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="space-y-8">
          <div className="stagger-item" style={{ animationDelay: '0.8s' }}>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-lg md:text-xl font-bold text-brand-navy">Command Center</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link to="/app/library" className="card card-hover flex flex-col items-center justify-center gap-3 p-4 md:p-5 text-center group">
                <div className="relative p-2 md:p-3 bg-brand-pale text-brand-blue rounded-full group-hover:scale-110 transition-transform">
                  <div className="absolute inset-0 rounded-full bg-brand-blue/20 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                  <Library size={20} className="md:w-6 md:h-6 relative z-10" />
                </div>
                <span className="font-bold text-brand-navy text-[10px] md:text-xs">Resource Library</span>
              </Link>
              <Link to="/app/courses" className="card card-hover flex flex-col items-center justify-center gap-3 p-4 md:p-5 text-center group">
                <div className="relative p-2 md:p-3 bg-brand-pale text-brand-blue rounded-full group-hover:scale-110 transition-transform">
                  <div className="absolute inset-0 rounded-full bg-brand-blue/20 animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                  <BookOpen size={20} className="md:w-6 md:h-6 relative z-10" />
                </div>
                <span className="font-bold text-brand-navy text-[10px] md:text-xs">Catalogue</span>
              </Link>
              <Link to="/app/assessments" className="card card-hover flex flex-col items-center justify-center gap-3 p-4 md:p-5 text-center group">
                <div className="relative p-2 md:p-3 bg-brand-pale text-brand-blue rounded-full group-hover:scale-110 transition-transform">
                  <div className="absolute inset-0 rounded-full bg-brand-blue/20 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                  <ClipboardList size={20} className="md:w-6 md:h-6 relative z-10" />
                </div>
                <span className="font-bold text-brand-navy text-[10px] md:text-xs">Evaluations</span>
              </Link>
              <Link to="/app/capstones" className="card card-hover flex flex-col items-center justify-center gap-3 p-4 md:p-5 text-center group">
                <div className="relative p-2 md:p-3 bg-brand-pale text-brand-blue rounded-full group-hover:scale-110 transition-transform">
                  <div className="absolute inset-0 rounded-full bg-brand-blue/20 animate-[ping_3.5s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                  <FolderOpen size={20} className="md:w-6 md:h-6 relative z-10" />
                </div>
                <span className="font-bold text-brand-navy text-[10px] md:text-xs">Capstones</span>
              </Link>
            </div>
          </div>

          <div className="stagger-item" style={{ animationDelay: '0.9s' }}>
            <div className="relative overflow-hidden rounded-2xl bg-brand-navy border border-brand-blue/30 shadow-[0_0_30px_rgba(48,72,245,0.15)] group p-[2px]">
              <div className="absolute inset-0 z-0 bg-[conic-gradient(from_0deg,#3048F5,#22d3ee,#3048F5)] animate-[spin_4s_linear_infinite] opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10 bg-brand-navy rounded-xl p-6 md:p-8 flex flex-col items-center justify-center text-center min-h-[220px] h-full overflow-hidden">
                <div className="absolute bottom-0 left-4 w-8 h-10 bg-cyan-400/20 rounded-full blur-sm animate-[float-balloon_4s_ease-in-out_infinite]"></div>
                <div className="absolute bottom-10 right-8 w-6 h-8 bg-brand-blue/30 rounded-full blur-sm animate-[float-balloon_5s_ease-in-out_infinite_1s]"></div>
                <div className="absolute top-4 right-12 w-10 h-12 bg-purple-400/10 rounded-full blur-sm animate-[float-balloon_6s_ease-in-out_infinite_2s]"></div>
                <Quote size={28} className="text-brand-blue/60 mb-4 animate-pulse relative z-10" />
                <p className="text-base md:text-lg font-bold text-white leading-relaxed mb-4 relative z-10 drop-shadow-md">"{quote.text}"</p>
                <div className="flex items-center gap-2 relative z-10">
                  <div className="w-6 h-px bg-brand-blue/50"></div>
                  <p className="text-[10px] font-bold text-cyan-300 uppercase tracking-widest">{quote.author}</p>
                  <div className="w-6 h-px bg-brand-blue/50"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="stagger-item" style={{ animationDelay: '1.0s' }}>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-lg md:text-xl font-bold text-brand-navy">Recent Activity</h3>
            </div>
            <div className="card p-0 overflow-hidden shadow-sm">
              <ul className="divide-y divide-brand-border max-h-[300px] overflow-y-auto custom-scrollbar">
                {data.recent_activity?.map((act: any, i: number) => (
                  <li key={i} className="p-4 flex gap-3 hover:bg-gray-50 transition-colors group cursor-pointer">
                    <div className="mt-0.5 relative transition-transform duration-300 group-hover:translate-x-1">
                       <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm ${act.action.toLowerCase().includes("pass") ? "bg-green-100 text-green-600" : act.action.toLowerCase().includes("complet") ? "bg-blue-100 text-brand-blue" : "bg-gray-100 text-gray-500"}`}>
                         {act.action.toLowerCase().includes("pass") ? <CheckCircle size={12}/> : <Clock size={12}/>}
                       </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-navy leading-tight group-hover:text-brand-blue transition-colors">{act.action}</p>
                      <p className="text-[10px] text-brand-muted mt-1 uppercase tracking-wider">{new Date(act.date).toLocaleDateString()}</p>
                    </div>
                  </li>
                ))}
                {(!data.recent_activity || data.recent_activity.length === 0) && (
                  <li className="p-6 text-center text-sm text-brand-muted">No recent activity.</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-gradient-to-r from-brand-navy to-[#1a2e5e] rounded-2xl p-6 md:p-12 relative overflow-hidden shadow-xl border border-brand-blue/20 stagger-item" style={{ animationDelay: '1.1s' }}>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 opacity-5"><Target size={250} /></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 opacity-5"><Zap size={200} /></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="md:w-2/3 text-center md:text-left">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-3 flex items-center justify-center md:justify-start gap-3">
              <ShieldCheck className="text-brand-blue" size={24} /> The Data Obits Standard
            </h2>
            <p className="text-brand-pale text-sm leading-relaxed max-w-3xl">
              Mastery is not achieved by chance; it is built through consistent, deliberate practice. Every lesson you complete, every assessment you pass, and every trend line on your dashboard represents a tangible step toward becoming a job-ready data professional.
            </p>
          </div>
          <div className="md:w-1/3 flex justify-center md:justify-end w-full">
            <Link to="/app/courses" className="btn-primary py-2.5 px-6 md:py-3 md:px-8 text-sm shadow-[0_0_20px_rgba(48,72,245,0.4)] hover:shadow-[0_0_30px_rgba(48,72,245,0.7)] transition-all flex items-center gap-2 whitespace-nowrap">
               Advance Skillset <ArrowRight size={18}/>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-balloon {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-30px) scale(1.1); }
        }
        @keyframes pulseImage {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.15); }
        }
        @keyframes waveHand {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(14deg); }
          50% { transform: rotate(-8deg); }
          75% { transform: rotate(10deg); }
        }
      `}</style>
    </div>
  );
}
