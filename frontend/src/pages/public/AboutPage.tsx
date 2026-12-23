import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  Compass, Eye, Target, ShieldCheck, CheckCircle2,
  AlertTriangle, BrainCircuit, Layers, Users, Award,
  BookOpen, ArrowRight, Sparkles, TrendingUp, Code2,
  Database, BarChart3, GraduationCap, Quote, Lightbulb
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

const PHILOSOPHY_PRINCIPLES = [
  {
    num: "01",
    icon: <BrainCircuit size={22} />,
    title: "Analytical Thinking Before Tool Operation",
    desc: "Learners understand the questions they are trying to answer and the problems they are solving before focusing on technical operations.",
  },
  {
    num: "02",
    icon: <Lightbulb size={22} />,
    title: "Understanding Before Execution",
    desc: "Concepts, processes, and underlying principles are understood rather than memorized instructions or demonstrated procedures.",
  },
  {
    num: "03",
    icon: <Code2 size={22} />,
    title: "Tools as Instruments, Not Objectives",
    desc: "Software and technologies are means to accomplish analytical objectives—not an end in themselves.",
  },
  {
    num: "04",
    icon: <BarChart3 size={22} />,
    title: "Practical Application",
    desc: "Knowledge becomes meaningful when applied through realistic scenarios, analytical tasks, and projects.",
  },
  {
    num: "05",
    icon: <ShieldCheck size={22} />,
    title: "Evidence-Based Reasoning",
    desc: "Learners examine information carefully, identify patterns, interpret findings, recognize limitations, and base conclusions on evidence.",
  },
  {
    num: "06",
    icon: <Target size={22} />,
    title: "Independent Problem-Solving",
    desc: "Approaching unfamiliar tasks independently, adapting knowledge, and making informed decisions about methods and tools.",
  },
];

const LEARNING_STANDARDS = [
  {
    step: "01",
    icon: <Layers size={22} />,
    title: "Structured Learning Pathways",
    desc: "Modules and lessons follow a defined sequence—foundational concepts first, before more demanding topics.",
  },
  {
    step: "02",
    icon: <BrainCircuit size={22} />,
    title: "Analytical & Conceptual Understanding",
    desc: "Understanding the purpose behind analytical activities, the questions investigated, and the reasoning behind approaches.",
  },
  {
    step: "03",
    icon: <CheckCircle2 size={22} />,
    title: "Assessment-Based Progression",
    desc: "Learners demonstrate understanding before progressing—the emphasis is on proving knowledge, not merely completing videos.",
  },
  {
    step: "04",
    icon: <Database size={22} />,
    title: "Practical & Problem-Based Learning",
    desc: "Connecting technical skills to practical exercises, analytical tasks, and real scenarios they are intended to address.",
  },
  {
    step: "05",
    icon: <Award size={22} />,
    title: "Project-Based Demonstration & Competency",
    desc: "Capstone projects bring together knowledge, analytical reasoning, and technical skills to demonstrate practical competence.",
  },
];

const AUDIENCES = [
  {
    icon: <GraduationCap size={22} />,
    title: "University Students",
    desc: "Developing additional analytical and professional capabilities alongside academic studies.",
  },
  {
    icon: <Sparkles size={22} />,
    title: "Recent Graduates",
    desc: "Preparing for practical opportunities in the digital economy with demonstrable competence.",
  },
  {
    icon: <BookOpen size={22} />,
    title: "Beginners",
    desc: "Seeking a structured, no-nonsense introduction to technology and analytical disciplines.",
  },
  {
    icon: <Compass size={22} />,
    title: "Career Changers",
    desc: "Exploring and transitioning into data and technology roles with a clear roadmap.",
  },
  {
    icon: <TrendingUp size={22} />,
    title: "Working Professionals",
    desc: "Strengthening analytical, technical, and problem-solving capabilities for career growth.",
  },
];

const COMMITMENT_CAPABILITIES = [
  "Understand unfamiliar problems and identify what needs to be investigated.",
  "Translate practical problems into meaningful analytical questions.",
  "Determine what information or data is required.",
  "Select appropriate methods, techniques, and tools.",
  "Examine, analyse, and interpret information.",
  "Draw conclusions supported by evidence.",
  "Communicate findings and develop meaningful recommendations.",
  "Apply knowledge to unfamiliar situations and practical challenges.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FD] font-sans overflow-x-hidden">
      <PublicNavbar variant="dark" />

      {/* ================= HERO ================= */}
      <section className="relative bg-[#071735] pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-[32rem] h-[32rem] bg-brand-blue/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-10 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-5">
                  <Compass size={14} /> About Data Obits Institute
                </div>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] mb-5">
                  Developing Analytical Thinkers &{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue">
                    Building Practical Competence.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-brand-pale text-base md:text-xl leading-relaxed mb-6 max-w-2xl">
                  Data Obits Institute is a technology education institution focused on developing analytical competence, practical problem-solving abilities, and relevant digital skills through structured, career-oriented learning.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/programmes"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm md:text-base shadow-[0_0_25px_rgba(48,72,245,0.5)] hover:bg-blue-600 hover:scale-105 transition-all"
                  >
                    Explore Programmes <ArrowRight size={18} />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-sm md:text-base hover:bg-white/15 transition-all"
                  >
                    <Layers size={18} className="text-cyan-300" /> See How It Works
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Visual Illustration Card */}
            <Reveal delay={200} className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.55)] group">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                  alt="Analytical thinkers collaborating on real-world technology problems"
                  className="w-full h-[300px] md:h-[380px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/50 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-1">
                    Our Core Belief
                  </p>
                  <p className="text-white font-bold text-base md:text-lg leading-snug">
                    The tool is not the objective. It is an instrument for answering a question, solving a problem, or supporting a decision.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="relative py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
                <BookOpen size={14} /> Who We Are
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-5 leading-tight">
                Beyond operating software — towards thinking critically and solving real problems.
              </h2>
              <div className="space-y-4 text-brand-text text-sm md:text-base leading-relaxed">
                <p>
                  We believe that the true value of technology education goes beyond learning how to operate software or becoming familiar with particular tools. It lies in developing the ability to think critically, understand problems, investigate questions, interpret information, and use evidence to make informed decisions.
                </p>
                <p>
                  Whether working with <strong className="text-brand-navy">Excel, SQL, Python, Power BI</strong>, or other technologies, the tool itself is not the ultimate objective. It is an instrument for accomplishing something meaningful: answering a question, investigating a situation, solving a problem, improving a process, or supporting a decision.
                </p>
                <p>
                  Through structured lessons, assessments, practical exercises, and project-based learning, we help learners approach unfamiliar problems with clarity, discipline, and confidence.
                </p>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-brand-border shadow-card col-span-2">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=900"
                    alt="Analytical dashboards and data investigation"
                    className="w-full h-44 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-brand-border shadow-card">
                  <img
                    src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=600"
                    alt="Writing code and queries to investigate problems"
                    className="w-full h-36 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-brand-border shadow-card">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600"
                    alt="Team discussing analytical evidence and decisions"
                    className="w-full h-36 object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION CARDS ================= */}
      <section className="relative py-16 md:py-24 bg-[#071735] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-[28rem] h-[28rem] bg-brand-blue/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-4">
                <Target size={13} /> Purpose & Direction
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
                Mission & Vision
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* MISSION CARD */}
            <Reveal delay={0}>
              <div className="group relative h-full rounded-3xl bg-white/[0.05] border border-cyan-300/25 backdrop-blur-xl p-7 md:p-9 hover:bg-white/[0.08] hover:border-cyan-300/50 transition-all duration-300 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400/25 to-brand-blue/30 border border-cyan-300/40 text-cyan-300 flex items-center justify-center">
                      <Target size={26} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300/80">
                      01 / Mission
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Our Mission
                  </h3>
                  <p className="text-brand-pale text-sm md:text-base leading-relaxed mb-6">
                    To make quality technology education accessible through structured, practical, and career-focused learning that develops analytical thinking, problem-solving abilities, technical competence, and the capacity to make evidence-based decisions.
                  </p>
                  <div className="pt-5 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-cyan-300">
                    <CheckCircle2 size={15} /> Accessible • Practical • Career-Focused
                  </div>
                </div>
              </div>
            </Reveal>

            {/* VISION CARD */}
            <Reveal delay={150}>
              <div className="group relative h-full rounded-3xl bg-white/[0.05] border border-blue-400/25 backdrop-blur-xl p-7 md:p-9 hover:bg-white/[0.08] hover:border-blue-400/50 transition-all duration-300 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400/25 to-indigo-500/30 border border-blue-300/40 text-blue-300 flex items-center justify-center">
                      <Eye size={26} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300/80">
                      02 / Vision
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Our Vision
                  </h3>
                  <p className="text-brand-pale text-sm md:text-base leading-relaxed mb-6">
                    To become a trusted institution for accessible technology education, developing a generation of analytical thinkers and competent professionals capable of using knowledge, data, and technology to address meaningful problems and contribute to a data-driven world.
                  </p>
                  <div className="pt-5 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-blue-300">
                    <CheckCircle2 size={15} /> Trusted • Inclusive • Future-Ready
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= WHY ESTABLISHED (THE GAP) ================= */}
      <section className="relative py-16 md:py-24 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold mb-4">
                <AlertTriangle size={14} /> Why We Were Established
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-4">
                Access to information is not the same as practical competence.
              </h2>
              <p className="text-brand-muted text-sm md:text-base">
                Today, individuals can access countless tutorials and resources. Yet a person may learn how to create a spreadsheet, write SQL queries, build a dashboard, or execute Python code without understanding the problem those activities are supposed to solve.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <Reveal className="lg:col-span-5">
              <div className="relative h-full min-h-[320px] rounded-3xl overflow-hidden border border-brand-border shadow-[0_20px_50px_rgba(7,23,53,0.12)]">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=900"
                  alt="Learner overwhelmed by scattered online tutorials"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/55 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-1">
                    The Gap We Address
                  </p>
                  <p className="text-white font-bold text-lg leading-snug">
                    Bridging the divide between knowing how to use a tool and knowing how to use it meaningfully.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Information Overload",
                  desc: "Too many learning resources make it difficult to identify a clear starting point and follow a coherent path.",
                },
                {
                  title: "Lack of Analytical Direction",
                  desc: "Learners may know technical operations but struggle to identify the right questions or relevant information.",
                },
                {
                  title: "Limited Practical Understanding",
                  desc: "Learning concepts theoretically does not necessarily develop the ability to apply them in unfamiliar situations.",
                },
                {
                  title: "Tool Dependency",
                  desc: "Familiarity with specific software without the underlying reasoning needed to adapt to other tools.",
                },
                {
                  title: "Uncertainty About Competence",
                  desc: "Completing lessons or following tutorials does not always demonstrate the ability to solve real-world problems.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 90} className={i === 4 ? "sm:col-span-2" : ""}>
                  <div className="h-full rounded-2xl bg-[#F7F9FD] border border-brand-border p-5 hover:border-brand-blue/40 hover:shadow-md transition-all">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="w-7 h-7 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-black shrink-0">
                        0{i + 1}
                      </span>
                      <h3 className="font-bold text-brand-navy text-sm md:text-base">{item.title}</h3>
                    </div>
                    <p className="text-xs md:text-sm text-brand-muted leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= EDUCATIONAL PHILOSOPHY ================= */}
      <section className="relative py-16 md:py-24 bg-[#071735] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-blue/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-4">
                <BrainCircuit size={13} /> Our Educational Philosophy
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
                Analytical competence must come before tool proficiency.
              </h2>
              <p className="text-brand-pale text-sm md:text-base leading-relaxed">
                Tools and technologies change. The ability to think critically, ask meaningful questions, reason logically, interpret evidence, and solve problems remains fundamental.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PHILOSOPHY_PRINCIPLES.map((p, i) => (
              <Reveal key={p.num} delay={i * 80}>
                <div className="group relative h-full rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur p-6 hover:bg-white/[0.08] hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-cyan-400/15 border border-cyan-300/35 text-cyan-300 flex items-center justify-center">
                      {p.icon}
                    </div>
                    <span className="font-display text-2xl font-bold text-white/20">{p.num}</span>
                  </div>
                  <h3 className="text-white font-bold text-base md:text-lg mb-2 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-brand-pale text-xs md:text-sm leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= THE DATA OBITS LEARNING STANDARD ================= */}
      <section className="relative py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
                <ShieldCheck size={14} /> The Data Obits Learning Standard
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy leading-tight mb-4">
                Designed to build thinking, knowledge, and practical capability.
              </h2>
              <p className="text-brand-muted text-sm md:text-base leading-relaxed">
                Our learning model is structured around five standards that develop more than familiarity with software—helping learners investigate problems and support decisions with evidence.
              </p>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-brand-border shadow-card">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=900"
                  alt="Structured study and analytical progression"
                  className="w-full h-48 object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {LEARNING_STANDARDS.map((s, i) => (
              <Reveal key={s.step} delay={i * 80}>
                <div className="h-full rounded-2xl bg-[#F7F9FD] border border-brand-border p-5 hover:border-brand-blue/40 hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-brand-border text-brand-blue flex items-center justify-center shadow-sm">
                      {s.icon}
                    </div>
                    <span className="text-xs font-black text-brand-blue/60">Step {s.step}</span>
                  </div>
                  <h3 className="font-bold text-brand-navy text-sm mb-2 leading-snug">{s.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHO WE SERVE ================= */}
      <section className="relative py-16 md:py-24 bg-[#071735] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-1/4 w-96 h-96 bg-brand-blue/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-4">
                <Users size={13} /> Who We Serve
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
                Built for learners at every stage.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AUDIENCES.map((a, i) => (
              <Reveal key={a.title} delay={i * 80}>
                <div className="h-full rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur p-5 hover:bg-white/[0.09] hover:border-cyan-400/40 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-cyan-400/15 border border-cyan-300/35 text-cyan-300 flex items-center justify-center mb-4">
                    {a.icon}
                  </div>
                  <h3 className="text-white font-bold text-sm md:text-base mb-2">{a.title}</h3>
                  <p className="text-brand-pale text-xs leading-relaxed">{a.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OUR COMMITMENT TO LEARNERS ================= */}
      <section className="relative py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-brand-border shadow-[0_20px_50px_rgba(7,23,53,0.12)]">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=900"
                  alt="Mentor guiding a learner through evidence-based problem solving"
                  className="w-full h-[340px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071735]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-white font-bold text-base leading-snug">
                    "We don't want learners dependent on remembering where to click. We want them to understand why and determine the right approach."
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 py-1 rounded-full text-xs font-bold mb-4">
                <Award size={14} /> Our Commitment to Learners
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-4">
                Capabilities we help every learner develop.
              </h2>
              <p className="text-brand-muted text-sm md:text-base mb-6">
                Technical knowledge is important, but technical knowledge without the ability to apply it meaningfully has limitations. Our objective is to help learners:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMMITMENT_CAPABILITIES.map((cap, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 bg-[#F7F9FD] border border-brand-border rounded-xl p-3.5"
                  >
                    <CheckCircle2 size={17} className="text-brand-blue shrink-0 mt-0.5" />
                    <span className="text-xs md:text-sm text-brand-navy font-medium leading-snug">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM QUOTE + CTA ================= */}
      <section className="relative bg-[#071735] py-16 md:py-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <Quote size={34} className="mx-auto text-cyan-400/70 mb-5" />
          <p className="font-display text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-white leading-tight italic mb-6">
            "Our priority is not merely to teach people how to use tools. It is to develop people who know how to think, analyse, investigate, and solve problems using the tools available to them."
          </p>
          <p className="text-brand-pale text-sm md:text-base mb-8">
            Learn with purpose. Think analytically. Solve meaningful problems.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/programmes/data-analytics"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-blue text-white font-bold text-sm md:text-base shadow-[0_0_25px_rgba(48,72,245,0.5)] hover:bg-blue-600 hover:scale-105 transition-all"
            >
              Explore Data Analytics Programmes <ArrowRight size={18} />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white font-bold text-sm md:text-base hover:bg-white/15 transition-all"
            >
              Create an Account
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
