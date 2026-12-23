import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Newspaper, ArrowRight, Clock, BookOpen, Sparkles, TrendingUp } from "lucide-react";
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

const ARTICLES = [
  {
    slug: "growing-importance-of-data",
    title: "The Growing Importance of Data in the Modern World",
    excerpt:
      "Understanding how data shapes our decisions, transforms industries, influences economies, and drives the development of modern society.",
    category: "Data Fundamentals",
    readTime: "18 min read",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    alt: "Data analytics and modern decision-making",
    highlights: ["Everyday life", "Business & Economy", "Analytics", "Data Literacy"],
  },
  {
    slug: "technology-and-modern-life",
    title: "Technology and the Transformation of Modern Life",
    excerpt:
      "How technological advancement is reshaping our environment, workplaces, economies, and everyday experiences — and how individuals and organisations can harness its potential.",
    category: "Technology & Society",
    readTime: "20 min read",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000",
    alt: "Modern technology transforming everyday life",
    highlights: ["Work & Automation", "AI", "Digital Economy", "Nigerian Context"],
  },
];

export default function KnowledgeHubPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FD] font-sans overflow-x-hidden">
      <PublicNavbar variant="dark" />

      {/* ================= HERO ================= */}
      <section className="relative bg-[#071735] pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-[32rem] h-[32rem] bg-brand-blue/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-5">
              <Newspaper size={14} /> Knowledge Hub
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] mb-5 max-w-4xl mx-auto">
              Insights on Data, Technology &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue">
                Analytical Thinking.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-brand-pale text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Foundational articles exploring why data literacy, analytical reasoning, and purposeful technology use matter in the modern world—and how they connect to practical competence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= ARTICLE CARDS ================= */}
      <section className="relative py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ARTICLES.map((article, i) => (
              <Reveal key={article.slug} delay={i * 120}>
                <Link
                  to={`/knowledge-hub/${article.slug}`}
                  className="group block h-full rounded-3xl overflow-hidden border border-brand-border bg-white shadow-card hover:shadow-[0_25px_60px_rgba(48,72,245,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={article.img}
                      alt={article.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071735]/80 via-[#071735]/20 to-transparent" />
                    <span className="absolute top-4 left-4 bg-brand-blue text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                    <span className="absolute top-4 right-4 bg-black/50 backdrop-blur text-white text-[11px] font-medium px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                      <Clock size={12} /> {article.readTime}
                    </span>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-1">
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-navy leading-snug mb-3 group-hover:text-brand-blue transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-sm md:text-base text-brand-muted leading-relaxed mb-5">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {article.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-bold bg-brand-pale text-brand-blue px-2.5 py-1 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-brand-blue">
                      Read Full Article{" "}
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Bottom bridge to programmes */}
          <Reveal delay={150}>
            <div className="mt-14 rounded-3xl bg-[#071735] p-8 md:p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-cyan-300 mb-2">
                    <Sparkles size={13} /> Put the knowledge into practice
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold mb-2 text-white">
                    Ready to build practical competence?
                  </h3>
                  <p className="text-brand-pale text-sm md:text-base">
                    Explore our Basic and Advanced Data Analytics programmes to turn understanding into demonstrable skill.
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2.5 lg:items-end">
                  <Link
                    to="/programmes/data-analytics"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm hover:bg-blue-600 transition-colors"
                  >
                    Explore Data Analytics <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/programmes"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-sm hover:bg-white/15 transition-colors"
                  >
                    <BookOpen size={16} /> All Programmes
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
