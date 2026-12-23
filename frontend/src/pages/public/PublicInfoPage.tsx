import { useLocation, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  Shield, FileText, Mail, HelpCircle,
  CheckCircle2, Clock, ChevronDown,
  Phone, MessageCircle, Sparkles, Headphones, ExternalLink,
  ShieldCheck, ArrowRight, Search
} from "lucide-react";
import PublicNavbar, { PublicFooter } from "./PublicNavbar";

/* =========================================================
   LOCAL REVEAL COMPONENT — fade-up on viewport entry
   ========================================================= */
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
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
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

export default function PublicInfoPage() {
  const location = useLocation();
  const slug = location.pathname.replace(/^\/+|\/+$/g, "").split("/")[0].toLowerCase();

  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [activeFaqCategory, setActiveFaqCategory] = useState<number>(0);
  const [faqSearch, setFaqSearch] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  // Brand contact info
  const SUPPORT_EMAIL = "dataobitsinstitute@gmail.com";
  const SUPPORT_PHONE = "+234 904 954 5954";
  const SUPPORT_PHONE_RAW = "+2349049545954";
  const WHATSAPP_NUMBER = "2349151231092";
  const SUPPORT_HOURS = "Mon–Fri, 9:00 AM – 6:00 PM WAT";
  const SUPPORT_REPLY = "We aim to respond within 24 hours.";

  // ==========================================
  // 1. PRIVACY POLICY
  // ==========================================
  const renderPrivacy = () => (
    <div className="space-y-6 md:space-y-8 text-brand-text leading-relaxed text-sm md:text-base">

      <Reveal>
        <div className="bg-blue-50 border border-blue-100 p-5 md:p-6 rounded-2xl mb-6 md:mb-8">
          <h3 className="font-bold text-brand-navy mb-2 flex items-center gap-2 text-base md:text-lg">
            <Shield className="text-brand-blue" size={18} /> Your Privacy Matters
          </h3>
          <p className="text-xs md:text-sm">
            This Privacy Policy explains how Data Obits Institute collects, uses, and protects your personal information when you use our platform.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-brand-navy mb-2 md:mb-3">1. Information We Collect</h2>
          <p className="mb-2 md:mb-4 text-xs md:text-sm">We collect information to provide a seamless and secure learning experience:</p>
          <ul className="list-disc pl-5 md:pl-6 space-y-2 text-xs md:text-sm">
            <li><strong>Personal Information:</strong> Name, username, email address, phone number, and location.</li>
            <li><strong>Payment Information:</strong> Processed securely by <strong>Paystack</strong>. We do not store card details.</li>
            <li><strong>Learning Data:</strong> Lesson progress, assessment scores, capstone submissions, and SQL history.</li>
            <li><strong>Technical Data:</strong> IP address, browser type, and device information.</li>
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-brand-navy mb-2 md:mb-3">2. How We Use Your Information</h2>
          <ul className="list-disc pl-5 md:pl-6 space-y-2 text-xs md:text-sm">
            <li>To verify your identity and grant access to enrolled courses.</li>
            <li>To process payments securely via Paystack.</li>
            <li>To track progress, generate certificates, and provide feedback.</li>
            <li>To send transactional emails (verification, password resets).</li>
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-brand-navy mb-2 md:mb-3">3. Data Security and Sharing</h2>
          <p className="text-xs md:text-sm mb-2 md:mb-4">
            We do not sell or rent your personal information. Your data is only shared with trusted third-party providers (Paystack) to operate the platform. We use industry-standard security measures including HTTPS and hashed passwords.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="bg-[#F7F9FD] border border-brand-border p-4 md:p-6 rounded-2xl mt-6 md:mt-8">
          <p className="text-xs md:text-sm text-brand-text flex items-start gap-2">
            <Mail className="text-brand-blue flex-shrink-0 mt-0.5" size={16} />
            <span>
              Questions about this policy? Reach us at <strong className="text-brand-navy">{SUPPORT_EMAIL}</strong>.
            </span>
          </p>
        </div>
      </Reveal>
    </div>
  );

  // ==========================================
  // 2. TERMS OF SERVICE
  // ==========================================
  const renderTerms = () => (
    <div className="space-y-6 md:space-y-8 text-brand-text leading-relaxed text-sm md:text-base">

      <Reveal>
        <div className="bg-orange-50 border border-orange-100 p-5 md:p-6 rounded-2xl mb-6 md:mb-8">
          <h3 className="font-bold text-orange-900 mb-2 flex items-center gap-2 text-base md:text-lg">
            <FileText className="text-orange-600" size={18} /> Agreement to Terms
          </h3>
          <p className="text-xs md:text-sm text-orange-800">
            By accessing Data Obits Institute, you agree to be bound by these Terms of Service.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-brand-navy mb-2 md:mb-3">1. Account Registration</h2>
          <ul className="list-disc pl-5 md:pl-6 space-y-2 text-xs md:text-sm">
            <li>You must provide accurate and complete information.</li>
            <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
            <li>Accounts found to be shared may be suspended.</li>
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-brand-navy mb-2 md:mb-3">2. Course Access & IP</h2>
          <ul className="list-disc pl-5 md:pl-6 space-y-2 text-xs md:text-sm">
            <li>All course materials are the exclusive property of Data Obits Institute.</li>
            <li>You may <strong>not</strong> record, redistribute, or resell any course content.</li>
            <li>The first 3 lessons of the first module are free; full access requires payment.</li>
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-brand-navy mb-2 md:mb-3">3. Payments and Refunds</h2>
          <ul className="list-disc pl-5 md:pl-6 space-y-2 text-xs md:text-sm">
            <li>Payments are processed securely via <strong>Paystack</strong>.</li>
            <li>Because our courses contain immediate digital access, <strong>all sales are final</strong>.</li>
            <li>Refunds are only considered in cases of duplicate billing or proven technical failure.</li>
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-brand-navy mb-2 md:mb-3">4. Academic Integrity</h2>
          <ul className="list-disc pl-5 md:pl-6 space-y-2 text-xs md:text-sm">
            <li>You must complete assessments and capstones independently.</li>
            <li>Submitting AI-generated work as your own is strictly prohibited.</li>
            <li>Attempting to manipulate the sequential unlocking system will result in termination.</li>
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-brand-navy mb-2 md:mb-3">5. Certificates</h2>
          <p className="text-xs md:text-sm">
            Certificates require passing all assessments and capstone projects. We reserve the right to withhold certificates if cheating is detected.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="bg-[#F7F9FD] border border-brand-border p-4 md:p-6 rounded-2xl mt-6 md:mt-8">
          <p className="text-xs md:text-sm text-brand-text flex items-start gap-2">
            <ShieldCheck className="text-brand-blue flex-shrink-0 mt-0.5" size={16} />
            <span>
              We reserve the right to update these Terms. Questions? Reach us at <strong className="text-brand-navy">{SUPPORT_EMAIL}</strong>.
            </span>
          </p>
        </div>
      </Reveal>
    </div>
  );

  // ==========================================
  // 3. CONTACT SUPPORT — RESTRUCTURED
  // ==========================================
  const renderContact = () => {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

    const buildMailto = () => {
      const subject = encodeURIComponent(form.subject || "Enquiry from Data Obits Institute website");
      const body = encodeURIComponent(
        `Hello Data Obits Institute,\n\n${form.message}\n\n— ${form.name}\n${form.email}`
      );
      return `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      window.location.href = buildMailto();
    };

    return (
      <div className="space-y-10">

        {/* Intro */}
        <Reveal>
          <p className="text-base md:text-lg font-medium text-brand-navy leading-relaxed max-w-3xl">
            Need help? Our support team is here for you. Whether you have a technical issue, a question about a course, or need help with a payment — we are ready to assist.
          </p>
        </Reveal>

        {/* Contact channels — 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">

          <Reveal delay={0}>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="group relative block h-full rounded-2xl overflow-hidden border border-brand-border bg-white p-6 shadow-card hover:shadow-[0_20px_45px_rgba(48,72,245,0.16)] hover:-translate-y-1 transition-all"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl group-hover:bg-brand-blue/20 transition-colors" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mail size={22} />
                </div>
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Email us</p>
                <p className="font-bold text-brand-navy text-sm md:text-base break-all mb-2">{SUPPORT_EMAIL}</p>
                <p className="text-xs text-brand-muted">Best for detailed requests & documents.</p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={100}>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Data Obits Institute. I'd like to know more about your programs.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block h-full rounded-2xl overflow-hidden border border-brand-border bg-white p-6 shadow-card hover:shadow-[0_20px_45px_rgba(37,211,102,0.16)] hover:-translate-y-1 transition-all"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#25D366]/10 rounded-full blur-2xl group-hover:bg-[#25D366]/20 transition-colors" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <MessageCircle size={22} />
                </div>
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Chat on WhatsApp</p>
                <p className="font-bold text-brand-navy text-sm md:text-base mb-2">+234 915 123 1092</p>
                <p className="text-xs text-brand-muted">Fastest way to reach us for quick questions.</p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={200}>
            <a
              href={`tel:${SUPPORT_PHONE_RAW}`}
              className="group relative block h-full rounded-2xl overflow-hidden border border-brand-border bg-white p-6 shadow-card hover:shadow-[0_20px_45px_rgba(99,102,241,0.16)] hover:-translate-y-1 transition-all"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Phone size={22} />
                </div>
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Call us</p>
                <p className="font-bold text-brand-navy text-sm md:text-base mb-2">{SUPPORT_PHONE}</p>
                <p className="text-xs text-brand-muted">Available during support hours below.</p>
              </div>
            </a>
          </Reveal>
        </div>

        {/* Support hours bar */}
        <Reveal delay={100}>
          <div className="rounded-2xl bg-[#071735] p-5 md:p-6 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />
            <div className="w-12 h-12 rounded-xl bg-cyan-400/15 border border-cyan-300/40 text-cyan-300 flex items-center justify-center shrink-0">
              <Clock size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-cyan-300 uppercase tracking-[0.2em] mb-1">Support Hours</p>
              <p className="text-white font-bold text-sm md:text-base">{SUPPORT_HOURS}</p>
              <p className="text-brand-pale text-xs mt-0.5">{SUPPORT_REPLY}</p>
            </div>
          </div>
        </Reveal>

        {/* Form + Technical help side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Form */}
          <Reveal delay={100} className="lg:col-span-8">
            <div className="rounded-2xl bg-white border border-brand-border p-6 md:p-8 shadow-card h-full">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={18} className="text-brand-blue" />
                <h3 className="font-bold text-brand-navy text-base md:text-lg">Send us a message</h3>
              </div>
              <p className="text-xs md:text-sm text-brand-muted mb-6">
                Fill this in and your email app will open with a pre-filled message to <strong className="text-brand-navy">{SUPPORT_EMAIL}</strong>.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1.5">Your name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-brand-border rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition"
                      placeholder="e.g. Chidi Okeke"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1.5">Your email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-brand-border rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-navy mb-1.5">Subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-brand-border rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition"
                    placeholder="e.g. Question about the SQL course"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-navy mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-brand-border rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue resize-none transition"
                    placeholder="Tell us what you need help with…"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn-primary w-full sm:w-auto py-3 px-6 inline-flex items-center justify-center gap-2 rounded-lg shadow-md"
                  >
                    Open Email App <ExternalLink size={16} />
                  </button>
                  <p className="text-[11px] text-brand-muted">
                    We reply to <strong>{SUPPORT_EMAIL}</strong> — usually within 24 hours.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>

          {/* Technical help box */}
          <Reveal delay={200} className="lg:col-span-4">
            <div className="rounded-2xl bg-[#F7F9FD] border border-brand-border p-6 h-full flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center mb-4">
                <Headphones size={20} />
              </div>
              <h3 className="font-bold text-brand-navy mb-2 text-sm md:text-base">Reporting a technical issue?</h3>
              <p className="text-xs md:text-sm text-brand-text leading-relaxed mb-4">
                Please include your <strong>username</strong> and an <strong>explanation of the error</strong> you are seeing. This helps our engineering team resolve it much faster.
              </p>
              <div className="mt-auto space-y-2">
                {[
                  "Your username",
                  "The page or feature involved",
                  "A short description of the error",
                ].map((tip) => (
                  <div key={tip} className="flex items-start gap-2 text-xs text-brand-navy">
                    <CheckCircle2 size={14} className="text-brand-blue shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Other help links */}
        <Reveal>
          <div className="rounded-2xl bg-[#071735] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <p className="text-[10px] font-bold text-cyan-300 uppercase tracking-[0.2em] mb-1">Before you write</p>
              <p className="text-white font-bold text-base md:text-lg">Many questions are already answered in our FAQ.</p>
              <p className="text-brand-pale text-xs md:text-sm mt-1">Check it first — you might find your answer instantly.</p>
            </div>
            <Link
              to="/faq"
              className="relative z-10 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-400 text-[#071735] font-bold text-sm hover:bg-cyan-300 transition-colors"
            >
              <HelpCircle size={16} /> Visit FAQ
            </Link>
          </div>
        </Reveal>
      </div>
    );
  };

  // ==========================================
  // 4. FAQ — RESTRUCTURED WITH CATEGORY TABS
  // ==========================================
  const renderFAQ = () => {
    const faqCategories = [
      {
        category: "General Platform",
        icon: <HelpCircle size={16} />,
        items: [
          { id: "g1", q: "What exactly is Data Obits Institute?", a: "We are a practical data education platform. We don't just teach theory; we force you to apply it. Through strict sequential unlocking and rigorous assessments, we ensure you build the muscle memory required to become a job-ready data professional." },
          { id: "g2", q: "Who are the courses designed for?", a: "Our pathways are designed for career switchers, fresh graduates, and working professionals who want a structured, no-nonsense approach to learning data without wasting time on scattered, passive tutorials." },
          { id: "g3", q: "Are the courses self-paced?", a: "Yes, you learn at your own speed. However, the platform enforces strict sequential unlocking. You cannot access Module 2 until you have completed all lessons and passed the assessment for Module 1. This guarantees you never skip the fundamentals." },
        ]
      },
      {
        category: "Learning & Assessments",
        icon: <CheckCircle2 size={16} />,
        items: [
          { id: "l1", q: "What happens if I fail an assessment?", a: "Don't worry. You have unlimited attempts to retake module assessments. We believe that mistakes are part of the learning process. If you fail, review the lesson content and try again until you pass." },
          { id: "l2", q: "How long do I have to complete a course?", a: "Once enrolled, you have lifetime access to the course materials. There are no deadlines forcing you to rush, but our structured framework is designed to keep you focused and moving forward consistently." },
          { id: "l3", q: "Do I get a certificate?", a: "Yes. Upon completing all modules, passing all rigorous assessments, and submitting your final capstone project, you will unlock your verified Data Obits certificate. It is designed to prove practical competence, not just attendance." },
        ]
      },
      {
        category: "Payments & Access",
        icon: <Shield size={16} />,
        items: [
          { id: "p1", q: "How do I pay for a course?", a: "We securely process payments via Paystack. You can pay with your debit card, bank transfer, or USSD. We do not store your card details on our servers." },
          { id: "p2", q: "Can I preview a course before paying?", a: "Absolutely. The first 3 lessons of the first module of every course are completely free. This allows you to experience our teaching style, the platform layout, and the rigor of the material before making a financial commitment." },
          { id: "p3", q: "What if I have a payment issue or need a refund?", a: `Please contact our support team at ${SUPPORT_EMAIL} with your payment reference from Paystack, and we will resolve it immediately. Please refer to our Terms of Service for our refund policy.` },
        ]
      }
    ];

    const filteredCategories = faqCategories.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          !faqSearch.trim() ||
          item.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
          item.a.toLowerCase().includes(faqSearch.toLowerCase())
      ),
    }));

    const activeGroup = filteredCategories[activeFaqCategory] || filteredCategories[0];

    return (
      <div className="space-y-8">

        {/* Intro + Search */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm md:text-lg text-brand-text leading-relaxed mb-5">
              Find answers to common questions about the platform, our learning methodology, and how to access your courses.
            </p>
            <div className="relative">
              <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder="Search questions or keywords..."
                className="w-full border border-brand-border rounded-xl pl-10 pr-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition"
              />
            </div>
          </div>
        </Reveal>

        {/* Category tabs */}
        <Reveal delay={80}>
          <div className="flex flex-wrap gap-2">
            {filteredCategories.map((group, idx) => {
              const isActive = activeFaqCategory === idx;
              return (
                <button
                  key={group.category}
                  onClick={() => {
                    setActiveFaqCategory(idx);
                    setOpenFaq(null);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all ${
                    isActive
                      ? "bg-brand-blue text-white shadow-[0_0_18px_rgba(48,72,245,0.4)]"
                      : "bg-white border border-brand-border text-brand-navy hover:border-brand-blue/40"
                  }`}
                >
                  {group.icon}
                  {group.category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active category content */}
        <Reveal delay={150}>
          <div className="rounded-2xl bg-white border border-brand-border p-5 md:p-7 shadow-card">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl bg-brand-pale text-brand-blue flex items-center justify-center">
                {activeGroup.icon}
              </div>
              <h2 className="text-lg md:text-xl font-bold text-brand-navy">
                {activeGroup.category}
              </h2>
            </div>

            {activeGroup.items.length === 0 ? (
              <p className="text-sm text-brand-muted py-6 text-center">
                No results for "{faqSearch}". Try a different keyword or browse another category.
              </p>
            ) : (
              <div className="space-y-3">
                {activeGroup.items.map((item) => {
                  const isOpen = openFaq === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                        isOpen
                          ? "border-brand-blue bg-blue-50/30"
                          : "border-brand-border bg-white hover:border-brand-blue/40"
                      }`}
                    >
                      <button
                        onClick={() => toggleFaq(item.id)}
                        className="w-full text-left px-4 md:px-5 py-3.5 md:py-4 flex justify-between items-center gap-3 focus:outline-none"
                      >
                        <span className={`font-bold text-sm md:text-base leading-snug ${isOpen ? "text-brand-blue" : "text-brand-navy"}`}>
                          {item.q}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`flex-shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-brand-blue" : "text-brand-muted"
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-4 md:px-5 pb-4 md:pb-5 pt-1">
                          <p className="text-xs md:text-sm text-brand-text leading-relaxed border-t border-blue-100 pt-3 md:pt-4">
                            {item.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        {/* Still need help CTA */}
        <Reveal delay={200}>
          <div className="rounded-2xl bg-[#071735] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <p className="text-[10px] font-bold text-cyan-300 uppercase tracking-[0.2em] mb-1">Still need help?</p>
              <p className="text-white font-bold text-base md:text-xl">Can't find what you're looking for?</p>
              <p className="text-brand-pale text-xs md:text-sm mt-1">Our support team is one message away.</p>
            </div>
            <Link
              to="/contact"
              className="relative z-10 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm hover:bg-blue-600 transition-colors"
            >
              Contact Support <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    );
  };

  // --- PAGE CONFIGURATION ---
  const getPageData = () => {
    switch (slug) {
      case "privacy": return {
        title: "Privacy Policy",
        subtitle: "How we collect, use, and protect your data.",
        icon: <Shield size={26} />,
        content: renderPrivacy()
      };
      case "terms": return {
        title: "Terms of Service",
        subtitle: "The rules and conditions for using the platform.",
        icon: <FileText size={26} />,
        content: renderTerms()
      };
      case "contact": return {
        title: "Contact Support",
        subtitle: "We're here to help you succeed.",
        icon: <Mail size={26} />,
        content: renderContact()
      };
      case "faq": return {
        title: "Frequently Asked Questions",
        subtitle: "Answers to common questions about the platform.",
        icon: <HelpCircle size={26} />,
        content: renderFAQ()
      };
      default: return {
        title: "Privacy Policy",
        subtitle: "How we collect, use, and protect your data.",
        icon: <Shield size={26} />,
        content: renderPrivacy()
      };
    }
  };

  const pageData = getPageData();

  return (
    <div className="min-h-screen bg-[#F7F9FD] font-sans overflow-x-hidden">
      <PublicNavbar variant="dark" />

      {/* ================= HERO ================= */}
      <section className="relative bg-[#071735] pt-28 md:pt-36 pb-14 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-[32rem] h-[32rem] bg-brand-blue/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
          <p className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-brand-pale/70 mb-4">
            <Link to="/" className="hover:text-cyan-300 transition-colors">Home</Link>
            <span className="opacity-50 mx-1.5">/</span>
            {pageData.title}
          </p>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-cyan-300/30 text-cyan-300 flex items-center justify-center flex-shrink-0">
              {pageData.icon}
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                {pageData.title}
              </h1>
              <p className="text-sm md:text-base text-brand-pale/80 mt-1 max-w-2xl">
                {pageData.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="relative py-12 md:py-16 bg-[#F7F9FD]">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <div className="bg-white rounded-3xl border border-brand-border shadow-[0_20px_50px_rgba(7,23,53,0.08)] p-5 md:p-10 lg:p-12">
            {pageData.content}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
