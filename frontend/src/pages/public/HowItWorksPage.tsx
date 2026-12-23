import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3, Database, Cpu, ArrowRight, Layers,
  CheckCircle2, BookOpen, Compass, Sparkles, Clock,
  BrainCircuit, ShieldCheck
} from "lucide-react";
import PublicNavbar, { PublicFooter } from "./PublicNavbar";

const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -50px 0px" }
    );
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function ProgrammesPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FD] font-sans overflow-x-hidden">
      <PublicNavbar variant="dark" />

      {/* ================= HERO ================= */}
      <section className="relative bg-[#071735] pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-[32rem] h-[32rem] bg-brand-blue/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-5">
                  <BookOpen size={14} /> Programmes & Course Catalogue
                </div>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] mb-5">
                  Develop Knowledge. Build Analytical Competence.{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue">
                    Solve Real-World Problems.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-brand-pale text-base md:text-xl leading-relaxed mb-6 max-w-2xl">
                  Our programmes combine structured instruction, conceptual understanding, practical learning, assessments, and project-based activities to develop the ability to understand problems and address them using appropriate methods and technologies.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/programmes/data-analytics"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm md:text-base shadow-[0_0_25px_rgba(48,72,245,0.5)] hover:bg-blue-600 hover:scale-105 transition-all"
                  >
                    View Data Analytics Programmes <ArrowRight size={18} />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-sm md:text-base hover:bg-white/15 transition-all"
                  >
                    <Layers size={18} className="text-cyan-300" /> How It Works
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
                  alt="Analytical programme pathways and real-world problem solving"
                  className="w-full h-[300px] md:h-[380px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/40 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-1">
                    Interconnected Pathways
                  </p>
                  <p className="text-white font-bold text-base md:text-lg">
                    Data Analytics • Data Science • Machine Learning
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= LEARNING PATHWAYS ================= */}
      <section className="relative py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
                <Compass size={14} /> Explore Our Learning Pathways
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-3">
                Several interconnected areas of technology and analytical practice.
              </h2>
              <p className="text-brand-muted text-sm md:text-base">
                Each pathway connects analytical reasoning, conceptual understanding, and practical tools.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* DATA ANALYTICS — FULLY AVAILABLE */}
            <Reveal delay={0}>
              <div className="h-full rounded-3xl overflow-hidden border border-brand-blue/30 bg-white shadow-[0_20px_50px_rgba(48,72,245,0.14)] flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
                    alt="Data Analytics programmes"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/30 to-transparent" />
                  <span className="absolute top-4 left-4 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Available Now
                  </span>
                </div>
                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-xl bg-brand-pale text-brand-blue flex items-center justify-center">
                      <BarChart3 size={22} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-brand-navy">
                      1. Data Analytics
                    </h3>
                  </div>
                  <p className="text-sm text-brand-text leading-relaxed mb-4">
                    Collect, prepare, examine, analyse, and interpret data to answer questions, investigate business problems, identify patterns, and support informed decisions.
                  </p>
                  <div className="space-y-2 mb-5">
                    <div className="bg-[#F7F9FD] border border-brand-border rounded-xl p-3">
                      <p className="text-xs font-bold text-brand-navy">Basic Data Analytics</p>
                      <p className="text-[11px] text-brand-muted mt-0.5">
                        For beginners: data concepts, Excel, SQL, visualization, statistics & practical analysis.
                      </p>
                    </div>
                    <div className="bg-[#F7F9FD] border border-brand-border rounded-xl p-3">
                      <p className="text-xs font-bold text-brand-navy">Advanced Data Analytics</p>
                      <p className="text-[11px] text-brand-muted mt-0.5">
                        For learners with fundamentals: deeper techniques, Python, advanced SQL & complex problem-solving.
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] text-brand-muted mb-5">
                    Independent learning pathways, each with its own curriculum and certificate.
                  </p>
                  <Link
                    to="/programmes/data-analytics"
                    className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm hover:bg-blue-600 transition-colors"
                  >
                    Explore Data Analytics Programmes <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* DATA SCIENCE — IN DEVELOPMENT */}
            <Reveal delay={120}>
              <div className="h-full rounded-3xl overflow-hidden border border-brand-border bg-white shadow-card flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800"
                    alt="Data Science pathway"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/30 to-transparent" />
                  <span className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    In Development
                  </span>
                </div>
                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                      <Database size={22} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-brand-navy">
                      2. Data Science
                    </h3>
                  </div>
                  <p className="text-sm text-brand-text leading-relaxed mb-4">
                    Brings together analytical reasoning, statistics, computing, and mathematical methods to extract knowledge and insights from data—extending beyond describing existing information to understanding patterns, relationships, and complex problems.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {["Statistics", "Computing", "Mathematical Methods", "Pattern Discovery"].map((t) => (
                      <span key={t} className="text-[11px] font-bold bg-brand-pale text-brand-blue px-2.5 py-1 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-brand-muted mt-auto">
                    This is an area of educational development within Data Obits Institute. Programme information will be provided as the pathway becomes available.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* MACHINE LEARNING — IN DEVELOPMENT */}
            <Reveal delay={240}>
              <div className="h-full rounded-3xl overflow-hidden border border-brand-border bg-white shadow-card flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
                    alt="Machine Learning pathway"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/30 to-transparent" />
                  <span className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    In Development
                  </span>
                </div>
                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                      <Cpu size={22} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-brand-navy">
                      3. Machine Learning
                    </h3>
                  </div>
                  <p className="text-sm text-brand-text leading-relaxed mb-4">
                    Focuses on methods that enable computer systems to learn patterns from data and use those patterns to perform tasks such as classification, prediction, and pattern recognition—connecting statistical reasoning, data preparation, algorithms, and computational methods.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {["Classification", "Prediction", "Algorithms", "Data Preparation"].map((t) => (
                      <span key={t} className="text-[11px] font-bold bg-purple-50 text-purple-700 px-2.5 py-1 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-brand-muted mt-auto">
                    This is also an area of educational development within Data Obits Institute.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= HOW PROGRAMMES ARE STRUCTURED ================= */}
      <section className="relative py-16 md:py-24 bg-[#071735] overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=900"
                  alt="Progressive structure from programme to capstone"
                  className="w-full h-[300px] md:h-[360px] object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-4">
                <Layers size={13} /> How Our Programmes Are Structured
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                Programme → Modules → Lessons → Assessments → Capstone Project
              </h2>
              <div className="space-y-3">
                {[
                  { label: "Programme", desc: "The complete learning pathway and its intended outcomes." },
                  { label: "Modules", desc: "Organized sections covering related concepts and skills." },
                  { label: "Lessons", desc: "Individual instructional units that develop specific knowledge and capabilities." },
                  { label: "Assessments", desc: "Activities designed to evaluate learners' understanding and progress." },
                  { label: "Capstone Project", desc: "An opportunity to apply accumulated knowledge and demonstrate practical competence." },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 bg-white/[0.05] border border-white/10 rounded-xl p-4"
                  >
                    <span className="w-7 h-7 rounded-lg bg-cyan-400/20 border border-cyan-300/40 text-cyan-300 flex items-center justify-center text-xs font-black shrink-0">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-white font-bold text-sm">{item.label}</p>
                      <p className="text-brand-pale text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= OUR APPROACH TO LEARNING ================= */}
      <section className="relative py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
                <BrainCircuit size={14} /> Our Approach to Learning
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy">
                Five important dimensions across every programme.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              {
                num: "1",
                title: "Analytical Thinking",
                desc: "Understanding problems, asking relevant questions, and identifying what needs to be investigated.",
              },
              {
                num: "2",
                title: "Conceptual Understanding",
                desc: "Developing a clear understanding of the principles and methods behind each subject.",
              },
              {
                num: "3",
                title: "Technical Proficiency",
                desc: "Learning to use relevant tools and technologies to accomplish analytical and practical tasks.",
              },
              {
                num: "4",
                title: "Practical Application",
                desc: "Applying knowledge to exercises, scenarios, and meaningful problems.",
              },
              {
                num: "5",
                title: "Demonstrable Competence",
                desc: "Showing what has been learned through assessments and projects.",
              },
            ].map((dim, i) => (
              <Reveal key={dim.num} delay={i * 80}>
                <div className="h-full rounded-2xl bg-[#F7F9FD] border border-brand-border p-5 hover:border-brand-blue/40 hover:shadow-md transition-all">
                  <span className="w-8 h-8 rounded-lg bg-brand-blue text-white flex items-center justify-center text-xs font-black mb-3">
                    {dim.num}
                  </span>
                  <h3 className="font-bold text-brand-navy text-sm mb-1.5">{dim.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{dim.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CHOOSING A PROGRAMME ================= */}
      <section className="relative py-16 md:py-24 bg-[#F7F9FD] border-t border-brand-border">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <Reveal>
            <div className="rounded-3xl bg-white border border-brand-border p-7 md:p-10 shadow-card">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
                <Sparkles size={14} /> Choosing a Programme
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-brand-navy mb-4">
                The right programme depends on your existing knowledge and goals.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="rounded-2xl bg-[#F7F9FD] border border-brand-border p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                    New to Data Analytics?
                  </p>
                  <p className="text-sm text-brand-text leading-relaxed">
                    <strong className="text-brand-navy">Basic Data Analytics</strong> provides an appropriate starting point—no previous data analytics or programming experience is required.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F7F9FD] border border-brand-border p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                    Already Understand Fundamentals?
                  </p>
                  <p className="text-sm text-brand-text leading-relaxed">
                    <strong className="text-brand-navy">Advanced Data Analytics</strong> offers a separate pathway to deepen analytical capabilities with SQL, Python, and statistical inference.
                  </p>
                </div>
              </div>
              <p className="text-xs text-brand-muted mt-4">
                For other areas such as Data Science and Machine Learning, programme information will be provided as those learning pathways become available.
              </p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Link
                  to="/programmes/data-analytics"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm shadow-md hover:bg-blue-600 transition-all"
                >
                  Compare Basic & Advanced Tracks <ArrowRight size={16} />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-brand-border text-brand-navy font-bold text-sm hover:border-brand-blue/50 transition-all"
                >
                  Create an Account
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
