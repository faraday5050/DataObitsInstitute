import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown, Menu, X, BookOpen, Compass, Layers,
  BarChart3, Newspaper, HelpCircle, Mail, ArrowRight,
  Sparkles, ShieldCheck, GraduationCap
} from "lucide-react";

export const AboutDropdownLinks = [
  {
    group: "Institute",
    items: [
      {
        name: "Our Story",
        desc: "Our mission, vision, philosophy & standard",
        path: "/about",
        icon: <Compass size={18} />,
      },
      {
        name: "How It Works",
        desc: "The 7-step structured learning journey",
        path: "/how-it-works",
        icon: <Layers size={18} />,
      },
    ],
  },
  {
    group: "Programmes",
    items: [
      {
        name: "Programmes & Catalogue",
        desc: "Data Analytics, Data Science & ML pathways",
        path: "/programmes",
        icon: <BookOpen size={18} />,
      },
      {
        name: "Data Analytics Programmes",
        desc: "Basic & Advanced tracks with full curriculum",
        path: "/programmes/data-analytics",
        icon: <BarChart3 size={18} />,
      },
    ],
  },
  {
    group: "Insights & Support",
    items: [
      {
        name: "Knowledge Hub",
        desc: "Articles on data, technology & modern life",
        path: "/knowledge-hub",
        icon: <Newspaper size={18} />,
      },
      {
        name: "FAQ",
        desc: "Answers to common platform questions",
        path: "/faq",
        icon: <HelpCircle size={18} />,
      },
      {
        name: "Contact Support",
        desc: "Reach our support team directly",
        path: "/contact",
        icon: <Mail size={18} />,
      },
    ],
  },
];

export default function PublicNavbar({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenu(false);
    setAboutOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isDarkNav = variant === "dark";
  const isAboutActive =
    ["/about", "/how-it-works", "/programmes", "/knowledge-hub"].some((p) =>
      location.pathname.startsWith(p)
    ) || ["/faq", "/contact", "/privacy", "/terms"].includes(location.pathname);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isDarkNav
          ? "h-14 md:h-16 bg-[#071735]/95 backdrop-blur-xl border-b border-cyan-400/30 shadow-[0_4px_30px_rgba(34,211,238,0.15)]"
          : "h-16 md:h-20 bg-[#071735]/80 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 text-lg md:text-xl font-bold text-white shrink-0">
          <img
            src="/logo.png"
            alt="Data Obits Institute"
            className="w-8 h-8 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
          />
          <span>
            Data Obits{" "}
            <span className="font-normal text-brand-pale text-xs md:text-sm">Institute</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-white/90">
          <Link
            to="/"
            className={`hover:text-cyan-300 transition-colors py-1 ${
              location.pathname === "/" ? "text-cyan-300 border-b-2 border-cyan-300" : ""
            }`}
          >
            Home
          </Link>

          {/* ABOUT DROPDOWN */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setAboutOpen((v) => !v)}
              onMouseEnter={() => setAboutOpen(true)}
              className={`inline-flex items-center gap-1.5 py-1 transition-colors hover:text-cyan-300 ${
                isAboutActive ? "text-cyan-300 border-b-2 border-cyan-300" : ""
              }`}
              aria-expanded={aboutOpen}
            >
              About
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${aboutOpen ? "rotate-180 text-cyan-300" : ""}`}
              />
            </button>

            {aboutOpen && (
              <div
                onMouseLeave={() => setAboutOpen(false)}
                className="absolute left-0 mt-3 w-[420px] rounded-2xl bg-[#071735]/98 backdrop-blur-2xl border border-cyan-400/30 shadow-[0_25px_70px_rgba(0,0,0,0.65)] p-4 z-50"
              >
                <div className="absolute -top-2 left-8 w-4 h-4 rotate-45 bg-[#071735] border-l border-t border-cyan-400/30" />
                <div className="space-y-4 relative z-10">
                  {AboutDropdownLinks.map((section) => (
                    <div key={section.group}>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300/80 px-2 mb-1.5">
                        {section.group}
                      </p>
                      <div className="space-y-1">
                        {section.items.map((item) => {
                          const active = location.pathname === item.path;
                          return (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={() => setAboutOpen(false)}
                              className={`flex items-start gap-3 p-2.5 rounded-xl transition-all ${
                                active
                                  ? "bg-brand-blue/30 border border-cyan-400/40 text-white"
                                  : "hover:bg-white/10 text-brand-pale hover:text-white"
                              }`}
                            >
                              <span className="mt-0.5 w-9 h-9 rounded-lg bg-cyan-400/15 border border-cyan-300/30 text-cyan-300 flex items-center justify-center shrink-0">
                                {item.icon}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-bold text-white leading-tight">
                                  {item.name}
                                </span>
                                <span className="block text-[11px] text-brand-pale/75 leading-snug mt-0.5">
                                  {item.desc}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/how-it-works"
            className={`hover:text-cyan-300 transition-colors py-1 ${
              location.pathname === "/how-it-works" ? "text-cyan-300 border-b-2 border-cyan-300" : ""
            }`}
          >
            How It Works
          </Link>

          <Link
            to="/programmes"
            className={`hover:text-cyan-300 transition-colors py-1 ${
              location.pathname.startsWith("/programmes") ? "text-cyan-300 border-b-2 border-cyan-300" : ""
            }`}
          >
            Programmes
          </Link>

          <Link
            to="/knowledge-hub"
            className={`hover:text-cyan-300 transition-colors py-1 ${
              location.pathname.startsWith("/knowledge-hub") ? "text-cyan-300 border-b-2 border-cyan-300" : ""
            }`}
          >
            Knowledge Hub
          </Link>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 text-sm font-bold text-white bg-brand-blue rounded-lg hover:bg-blue-600 transition-colors shadow-[0_0_18px_rgba(48,72,245,0.5)]"
          >
            Register
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenu((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="md:hidden bg-[#071735]/98 backdrop-blur-xl border-b border-cyan-400/25 px-4 pb-5 max-h-[85vh] overflow-y-auto custom-scrollbar">
          <div className="flex flex-col gap-1 py-3 text-sm font-medium text-white">
            <Link to="/" className="py-2.5 px-2 rounded-lg hover:bg-white/10">
              Home
            </Link>
            <Link to="/how-it-works" className="py-2.5 px-2 rounded-lg hover:bg-white/10">
              How It Works
            </Link>
            <Link to="/programmes" className="py-2.5 px-2 rounded-lg hover:bg-white/10">
              Programmes & Catalogue
            </Link>
            <Link to="/programmes/data-analytics" className="py-2 pl-5 text-brand-pale hover:text-white">
              → Data Analytics Programmes
            </Link>
            <Link to="/knowledge-hub" className="py-2.5 px-2 rounded-lg hover:bg-white/10">
              Knowledge Hub
            </Link>

            <button
              onClick={() => setMobileAboutOpen((v) => !v)}
              className="flex items-center justify-between py-2.5 px-2 rounded-lg hover:bg-white/10 text-cyan-300 font-bold mt-1"
            >
              <span>All About Pages</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${mobileAboutOpen ? "rotate-180" : ""}`}
              />
            </button>

            {mobileAboutOpen && (
              <div className="pl-3 border-l border-cyan-400/30 space-y-1.5 py-1">
                <Link to="/about" className="block py-2 px-2 rounded-lg hover:bg-white/10 text-brand-pale">
                  Our Story / About
                </Link>
                <Link to="/faq" className="block py-2 px-2 rounded-lg hover:bg-white/10 text-brand-pale">
                  FAQ
                </Link>
                <Link to="/contact" className="block py-2 px-2 rounded-lg hover:bg-white/10 text-brand-pale">
                  Contact Support
                </Link>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-3 border-t border-white/10">
            <Link
              to="/login"
              className="flex-1 text-center py-2.5 text-sm font-medium text-white border border-white/25 rounded-lg"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="flex-1 text-center py-2.5 text-sm font-bold text-white bg-brand-blue rounded-lg"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ===================== SHARED PUBLIC FOOTER ===================== */
export function PublicFooter() {
  return (
    <footer className="bg-brand-deepNavy pt-16 pb-8 relative z-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 text-xl font-bold text-white mb-4">
              <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
              Data Obits{" "}
              <span className="font-normal text-brand-pale text-sm mt-2">Institute</span>
            </div>
            <p className="text-brand-pale text-sm leading-relaxed mb-6 max-w-sm">
              Developing analytical thinkers and building practical competence through structured, career-oriented technology education.
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-brand-pale/80">
              <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <GraduationCap size={14} className="text-cyan-400" /> Basic & Advanced Analytics
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <Sparkles size={14} className="text-cyan-400" /> Data Science & ML
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">About</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Our Story & Mission
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-brand-pale hover:text-white transition-colors text-sm">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/programmes" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Programmes & Catalogue
                </Link>
              </li>
              <li>
                <Link to="/programmes/data-analytics" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Data Analytics Programmes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Knowledge & Support</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/knowledge-hub" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Knowledge Hub
                </Link>
              </li>
              <li>
                <Link to="/knowledge-hub/growing-importance-of-data" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Importance of Data
                </Link>
              </li>
              <li>
                <Link to="/knowledge-hub/technology-and-modern-life" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Technology & Modern Life
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-brand-pale hover:text-white transition-colors text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/privacy" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-brand-pale hover:text-white transition-colors text-sm">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-pale text-xs">
            © {new Date().getFullYear()} Data Obits Institute. All rights reserved.
          </p>
          <span className="flex items-center gap-1.5 text-xs text-brand-pale">
            <ShieldCheck size={14} className="text-green-400" /> Secure Payments by Paystack
          </span>
        </div>
      </div>
    </footer>
  );
}
