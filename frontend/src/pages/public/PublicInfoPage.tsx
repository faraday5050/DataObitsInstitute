import { useLocation, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft, Shield, FileText, Info, Mail, HelpCircle,
  CheckCircle2, Target, Zap, ShieldCheck, Database, Award,
  TrendingUp, Users, ArrowRight, Code2, BookOpen, Clock,
  BrainCircuit, Briefcase, Compass, HeartPulse, ChevronDown,
  Phone, MessageCircle, Sparkles, Headphones, ExternalLink
} from "lucide-react";

/* =========================================================
   LOCAL REVEAL COMPONENT — fade-up on viewport entry
   - Runs once per element (observer unobserves after trigger)
   - No horizontal motion
   - Reduced-motion: shows content instantly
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
      className={`reveal-fade-up ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function PublicInfoPage() {
  const location = useLocation();
  const slug = location.pathname.replace("/", "");

  const [openFaq, setOpenFaq] = useState<string | null>(null);

  // SCROLL TO TOP ON ROUTE CHANGE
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
  // 1. ABOUT US
  // ==========================================
  const renderAbout = () => (
    <div className="space-y-16 md:space-y-20">

      {/* Hero Intro */}
      <section>
        <Reveal>
          <div className="inline-flex items-center gap-2 bg-blue-50 text-brand-blue px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-bold mb-4 md:mb-6">
            <Target size={14} className="md:w-4 md:h-4" /> Our Mission
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-2xl md:text-5xl font-extrabold text-brand-navy leading-tight mb-4 md:mb-6">
            We don't just teach data.<br className="hidden md:block"/>
            <span className="text-brand-blue">We engineer professionals.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-base md:text-xl text-brand-text leading-relaxed mb-4 md:mb-6 max-w-3xl">
            You are not here to buy another video course. You are here for a transformation.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <p className="text-sm md:text-lg text-brand-text leading-relaxed max-w-3xl">
            We built Data Obits Institute because we saw brilliant people drowning in information overload, paralyzed by the fear of learning the wrong thing, and finishing courses without the confidence to write a single line of code in an interview. We built this platform to eliminate that fear and replace it with undeniable competence.
          </p>
        </Reveal>
      </section>

      {/* The Transformation Section */}
      <section>
        <Reveal>
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3 md:mb-4">The Transformation</h2>
            <p className="text-sm md:text-lg text-brand-muted max-w-2xl mx-auto">We identified the biggest fears that stop tech learners. Here is how Data Obits eliminates them.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

          <Reveal delay={0}>
            <div className="bg-white border border-brand-border p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start md:items-center gap-3 mb-3 md:mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BrainCircuit size={18} className="md:w-5 md:h-5" />
                </div>
                <h3 className="font-bold text-brand-navy text-base md:text-lg leading-tight">"Am I smart enough for this?"</h3>
              </div>
              <p className="text-xs md:text-sm text-brand-muted mb-3 md:mb-4 leading-relaxed">
                <strong className="text-red-600 font-semibold">The Fear:</strong> Getting lost in technical jargon and feeling like everyone else understands it but you.
              </p>
              <div className="flex items-start gap-2 bg-green-50/50 p-3 rounded-lg border border-green-100">
                <CheckCircle2 className="text-green-600 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-xs md:text-sm text-green-900 leading-relaxed"><strong className="text-green-700">The Fix:</strong> Strict sequential unlocking. We don't let you move forward until you've mastered the prerequisites.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="bg-white border border-brand-border p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start md:items-center gap-3 mb-3 md:mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-orange-50 text-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Compass size={18} className="md:w-5 md:h-5" />
                </div>
                <h3 className="font-bold text-brand-navy text-base md:text-lg leading-tight">"Am I learning the wrong thing?"</h3>
              </div>
              <p className="text-xs md:text-sm text-brand-muted mb-3 md:mb-4 leading-relaxed">
                <strong className="text-orange-600 font-semibold">The Fear:</strong> Drowning in YouTube tutorials and courses, wasting months without a clear direction.
              </p>
              <div className="flex items-start gap-2 bg-green-50/50 p-3 rounded-lg border border-green-100">
                <CheckCircle2 className="text-green-600 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-xs md:text-sm text-green-900 leading-relaxed"><strong className="text-green-700">The Fix:</strong> Structured pathways. A defined starting point, logical sequence, and clear milestone.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="bg-white border border-brand-border p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start md:items-center gap-3 mb-3 md:mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-purple-50 text-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Code2 size={18} className="md:w-5 md:h-5" />
                </div>
                <h3 className="font-bold text-brand-navy text-base md:text-lg leading-tight">"What if I can't do the real work?"</h3>
              </div>
              <p className="text-xs md:text-sm text-brand-muted mb-3 md:mb-4 leading-relaxed">
                <strong className="text-purple-600 font-semibold">The Fear:</strong> Knowing the theory but freezing when faced with a real-world dataset.
              </p>
              <div className="flex items-start gap-2 bg-green-50/50 p-3 rounded-lg border border-green-100">
                <CheckCircle2 className="text-green-600 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-xs md:text-sm text-green-900 leading-relaxed"><strong className="text-green-700">The Fix:</strong> Practical rigor. Rigorous assessments and capstones build undeniable muscle memory.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="bg-white border border-brand-border p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start md:items-center gap-3 mb-3 md:mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-50 text-brand-blue rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase size={18} className="md:w-5 md:h-5" />
                </div>
                <h3 className="font-bold text-brand-navy text-base md:text-lg leading-tight">"Will I actually get hired?"</h3>
              </div>
              <p className="text-xs md:text-sm text-brand-muted mb-3 md:mb-4 leading-relaxed">
                <strong className="text-brand-blue font-semibold">The Fear:</strong> Finishing a course and having nothing to show an employer except a certificate.
              </p>
              <div className="flex items-start gap-2 bg-green-50/50 p-3 rounded-lg border border-green-100">
                <CheckCircle2 className="text-green-600 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-xs md:text-sm text-green-900 leading-relaxed"><strong className="text-green-700">The Fix:</strong> A job-ready portfolio of real-world projects you can defend in any interview.</p>
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* The Data Obits Standard */}
      <section className="bg-gray-50 p-6 md:p-12 rounded-3xl border border-brand-border">
        <Reveal>
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-2 md:mb-3">The Data Obits Standard</h2>
            <p className="text-sm md:text-base text-brand-muted max-w-2xl mx-auto">We are not a video library. We are an ecosystem designed to force competence.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <Reveal delay={0}>
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0 text-brand-blue border border-gray-100">
                <ShieldCheck size={20} className="md:w-6 md:h-6" />
              </div>
              <div>
                <h4 className="text-base md:text-lg font-bold text-brand-navy mb-1">Strict Sequential Unlocking</h4>
                <p className="text-xs md:text-sm text-brand-text leading-relaxed">We don't let you skip the basics. You must pass your assessments before the next stage unlocks.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0 text-brand-blue border border-gray-100">
                <Database size={20} className="md:w-6 md:h-6" />
              </div>
              <div>
                <h4 className="text-base md:text-lg font-bold text-brand-navy mb-1">Capstone & Real Projects</h4>
                <p className="text-xs md:text-sm text-brand-text leading-relaxed">You will encounter a diverse range of real-world datasets to build your portfolio.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0 text-brand-blue border border-gray-100">
                <Users size={20} className="md:w-6 md:h-6" />
              </div>
              <div>
                <h4 className="text-base md:text-lg font-bold text-brand-navy mb-1">Expert Intervention</h4>
                <p className="text-xs md:text-sm text-brand-text leading-relaxed">Stuck on a concept? Schedule practical sessions with industry experts for direct clarity.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0 text-brand-blue border border-gray-100">
                <Award size={20} className="md:w-6 md:h-6" />
              </div>
              <div>
                <h4 className="text-base md:text-lg font-bold text-brand-navy mb-1">Verified Certification</h4>
                <p className="text-xs md:text-sm text-brand-text leading-relaxed">Certificates are issued only after you have proven your competence.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who is this for? */}
      <section>
        <Reveal>
          <div className="bg-brand-navy p-6 md:p-12 rounded-3xl relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <h2 className="text-xl md:text-3xl font-bold mb-6 md:mb-8 text-white relative z-10">Who is this for?</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 relative z-10">
              {[
                "Career switchers in Nigeria looking for a real way into tech.",
                "Fresh graduates who need practical skills, not just a degree.",
                "Working professionals looking to upskill without wasting time.",
                "Anyone who feels confused and needs a structured, focused path."
              ].map((item, i) => (
                <Reveal key={i} delay={i * 100}>
                  <div className="flex items-start gap-3 bg-white/10 p-3 md:p-4 rounded-xl border border-white/20">
                    <CheckCircle2 className="text-cyan-400 flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-white text-xs md:text-sm font-medium leading-relaxed">{item}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Roadmap */}
      <section className="border-t border-brand-border pt-8 md:pt-12">
        <Reveal>
          <div className="text-center mb-6 md:mb-8">
            <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-bold mb-3 md:mb-4">
              <Zap size={14} className="md:w-4 md:h-4" /> What's Next
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-brand-navy">We are constantly evolving.</h2>
            <p className="text-xs md:text-base text-brand-muted mt-2">To guarantee your transformation, we are actively developing:</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <Reveal delay={0}>
            <div className="text-center p-5 md:p-6 border border-brand-border rounded-2xl bg-white">
              <HeartPulse className="mx-auto text-brand-blue mb-2 md:mb-3" size={24} />
              <h4 className="font-bold text-brand-navy text-sm md:text-base mb-1 md:mb-2">AI-Powered Feedback</h4>
              <p className="text-xs text-brand-muted leading-relaxed">An intelligent helper that reviews your code and gives hints.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="text-center p-5 md:p-6 border border-brand-border rounded-2xl bg-white">
              <TrendingUp className="mx-auto text-brand-blue mb-2 md:mb-3" size={24} />
              <h4 className="font-bold text-brand-navy text-sm md:text-base mb-1 md:mb-2">Skill Matrix</h4>
              <p className="text-xs text-brand-muted leading-relaxed">A visual dashboard that shows exactly which skills you have mastered.</p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="text-center p-5 md:p-6 border border-brand-border rounded-2xl bg-white">
              <Briefcase className="mx-auto text-brand-blue mb-2 md:mb-3" size={24} />
              <h4 className="font-bold text-brand-navy text-sm md:text-base mb-1 md:mb-2">Portfolio Builder</h4>
              <p className="text-xs text-brand-muted leading-relaxed">A one-click export of your projects into a professional PDF.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <Reveal>
        <section className="text-center max-w-3xl mx-auto py-8 md:py-12 border-t border-brand-border">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-3 md:mb-4">Ready for the transformation?</h2>
          <p className="text-sm md:text-lg text-brand-text leading-relaxed mb-6 md:mb-8">
            Stop learning passively. Start building the skills that get you hired.
          </p>
          <Link to="/register" className="btn-primary w-full md:w-auto py-3 md:py-4 px-8 md:px-10 text-base md:text-lg shadow-lg shadow-brand-blue/30 inline-flex items-center justify-center gap-2 rounded-xl">
            Start Your Journey Today <ArrowRight size={18} className="md:w-5 md:h-5" />
          </Link>
        </section>
      </Reveal>

    </div>
  );

  // ==========================================
  // 2. PRIVACY POLICY
  // ==========================================
  const renderPrivacy = () => (
    <div className="space-y-6 md:space-y-8 text-brand-text leading-relaxed text-sm md:text-base">

      <Reveal>
        <div className="bg-blue-50 border border-blue-100 p-4 md:p-6 rounded-2xl mb-6 md:mb-8">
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
        <div className="bg-gray-50 border border-brand-border p-4 md:p-6 rounded-2xl mt-6 md:mt-8">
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
  // 3. TERMS OF SERVICE
  // ==========================================
  const renderTerms = () => (
    <div className="space-y-6 md:space-y-8 text-brand-text leading-relaxed text-sm md:text-base">

      <Reveal>
        <div className="bg-orange-50 border border-orange-100 p-4 md:p-6 rounded-2xl mb-6 md:mb-8">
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
        <div className="bg-gray-50 border border-brand-border p-4 md:p-6 rounded-2xl mt-6 md:mt-8">
          <p className="text-xs md:text-sm text-brand-text flex items-start gap-2">
            <Info className="text-brand-blue flex-shrink-0 mt-0.5" size={16} />
            <span>
              We reserve the right to update these Terms. Questions? Reach us at <strong className="text-brand-navy">{SUPPORT_EMAIL}</strong>.
            </span>
          </p>
        </div>
      </Reveal>
    </div>
  );

  // ==========================================
  // 4. CONTACT SUPPORT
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
      <div className="space-y-8 md:space-y-10">

        <Reveal>
          <p className="text-base md:text-lg font-medium text-brand-navy leading-relaxed">
            Need help? Our support team is here for you. Whether you have a technical issue, a question about a course, or need help with a payment — we are ready to assist.
          </p>
        </Reveal>

        {/* Big contact tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

          <Reveal delay={0}>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="group bg-white border border-brand-border p-5 md:p-6 rounded-2xl hover:border-brand-blue hover:shadow-md transition-all flex items-start gap-4 h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={22} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Email us</p>
                <p className="font-bold text-brand-navy text-sm md:text-base break-all">{SUPPORT_EMAIL}</p>
                <p className="text-[11px] text-brand-muted mt-1">Best for detailed requests & documents.</p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={100}>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Data Obits Institute. I'd like to know more about your programs.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-brand-border p-5 md:p-6 rounded-2xl hover:border-[#25D366] hover:shadow-md transition-all flex items-start gap-4 h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle size={22} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Chat on WhatsApp</p>
                <p className="font-bold text-brand-navy text-sm md:text-base">+234 915 123 1092</p>
                <p className="text-[11px] text-brand-muted mt-1">Fastest way to reach us for quick questions.</p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={200}>
            <a
              href={`tel:${SUPPORT_PHONE_RAW}`}
              className="group bg-white border border-brand-border p-5 md:p-6 rounded-2xl hover:border-brand-blue hover:shadow-md transition-all flex items-start gap-4 h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone size={22} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Call us</p>
                <p className="font-bold text-brand-navy text-sm md:text-base">{SUPPORT_PHONE}</p>
                <p className="text-[11px] text-brand-muted mt-1">Available during support hours below.</p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={300}>
            <div className="bg-white border border-brand-border p-5 md:p-6 rounded-2xl flex items-start gap-4 h-full">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                <Clock size={22} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Support hours</p>
                <p className="font-bold text-brand-navy text-sm md:text-base">{SUPPORT_HOURS}</p>
                <p className="text-[11px] text-brand-muted mt-1">{SUPPORT_REPLY}</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Send us a message (mailto form) */}
        <Reveal>
          <div className="bg-gray-50 border border-brand-border p-5 md:p-8 rounded-2xl">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={18} className="text-brand-blue" />
              <h3 className="font-bold text-brand-navy text-base md:text-lg">Send us a message</h3>
            </div>
            <p className="text-xs md:text-sm text-brand-muted mb-5">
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
              <button
                type="submit"
                className="btn-primary w-full md:w-auto py-3 px-6 inline-flex items-center justify-center gap-2 rounded-lg shadow-md"
              >
                Open Email App <ExternalLink size={16} />
              </button>
              <p className="text-[11px] text-brand-muted">
                We'll reply to <strong>{SUPPORT_EMAIL}</strong> — usually within 24 hours.
              </p>
            </form>
          </div>
        </Reveal>

        {/* Technical issues help box */}
        <Reveal>
          <div className="bg-blue-50 p-4 md:p-6 rounded-2xl border border-blue-100 flex items-start gap-3">
            <Headphones size={20} className="text-brand-blue flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-brand-navy mb-1.5 text-sm md:text-base">Reporting a technical issue?</h3>
              <p className="text-xs md:text-sm text-brand-text leading-relaxed">
                Please include your <strong>username</strong> and an <strong>explanation of the error</strong> you are seeing. This helps our engineering team resolve it much faster.
              </p>
            </div>
          </div>
        </Reveal>

      </div>
    );
  };

  // ==========================================
  // 5. FAQ
  // ==========================================
  const renderFAQ = () => {
    const faqCategories = [
      {
        category: "General Platform Questions",
        items: [
          { id: "g1", q: "What exactly is Data Obits Institute?", a: "We are a practical data education platform. We don't just teach theory; we force you to apply it. Through strict sequential unlocking and rigorous assessments, we ensure you build the muscle memory required to become a job-ready data professional." },
          { id: "g2", q: "Who are the courses designed for?", a: "Our pathways are designed for career switchers, fresh graduates, and working professionals who want a structured, no-nonsense approach to learning data without wasting time on scattered, passive tutorials." },
          { id: "g3", q: "Are the courses self-paced?", a: "Yes, you learn at your own speed. However, the platform enforces strict sequential unlocking. You cannot access Module 2 until you have completed all lessons and passed the assessment for Module 1. This guarantees you never skip the fundamentals." },
        ]
      },
      {
        category: "Learning & Assessments",
        items: [
          { id: "l1", q: "What happens if I fail an assessment?", a: "Don't worry. You have unlimited attempts to retake module assessments. We believe that mistakes are part of the learning process. If you fail, review the lesson content and try again until you pass." },
          { id: "l2", q: "How long do I have to complete a course?", a: "Once enrolled, you have lifetime access to the course materials. There are no deadlines forcing you to rush, but our structured framework is designed to keep you focused and moving forward consistently." },
          { id: "l3", q: "Do I get a certificate?", a: "Yes. Upon completing all modules, passing all rigorous assessments, and submitting your final capstone project, you will unlock your verified Data Obits certificate. It is designed to prove practical competence, not just attendance." },
        ]
      },
      {
        category: "Payments & Access",
        items: [
          { id: "p1", q: "How do I pay for a course?", a: "We securely process payments via Paystack. You can pay with your debit card, bank transfer, or USSD. We do not store your card details on our servers." },
          { id: "p2", q: "Can I preview a course before paying?", a: "Absolutely. The first 3 lessons of the first module of every course are completely free. This allows you to experience our teaching style, the platform layout, and the rigor of the material before making a financial commitment." },
          { id: "p3", q: "What if I have a payment issue or need a refund?", a: `Please contact our support team at ${SUPPORT_EMAIL} with your payment reference from Paystack, and we will resolve it immediately. Please refer to our Terms of Service for our refund policy.` },
        ]
      }
    ];

    return (
      <div className="space-y-8 md:space-y-12">
        <Reveal>
          <p className="text-sm md:text-lg text-brand-text max-w-3xl leading-relaxed">
            Find answers to common questions about the platform, our learning methodology, and how to access your courses.
          </p>
        </Reveal>

        {faqCategories.map((group, groupIndex) => (
          <Reveal key={groupIndex} delay={groupIndex * 100}>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-brand-navy mb-4 md:mb-6 flex items-center gap-2">
                <HelpCircle className="text-brand-blue w-5 h-5 md:w-6 md:h-6" />
                {group.category}
              </h2>

              <div className="space-y-3">
                {group.items.map((item) => {
                  const isOpen = openFaq === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`border rounded-xl transition-all duration-300 overflow-hidden ${isOpen ? 'border-brand-blue bg-blue-50/30' : 'border-brand-border bg-white hover:border-gray-300'}`}
                    >
                      <button
                        onClick={() => toggleFaq(item.id)}
                        className="w-full text-left px-4 md:px-5 py-3 md:py-4 flex justify-between items-center gap-3 md:gap-4 focus:outline-none"
                      >
                        <span className={`font-bold text-sm md:text-base leading-snug ${isOpen ? 'text-brand-blue' : 'text-brand-navy'}`}>
                          {item.q}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-blue' : 'text-gray-400'}`}
                        />
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pb-4 md:pb-5' : 'max-h-0 opacity-0'}`}
                      >
                        <p className="px-4 md:px-5 text-brand-text text-xs md:text-sm leading-relaxed border-t border-blue-100 pt-3 md:pt-4 mx-4 md:mx-5">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    );
  };

  // --- PAGE CONFIGURATION ---
  const getPageData = () => {
    switch (slug) {
      case "about": return {
        title: "Our Story",
        subtitle: "Why we built Data Obits Institute — and what makes us different.",
        icon: <BookOpen size={28} />,
        content: renderAbout()
      };
      case "privacy": return {
        title: "Privacy Policy",
        subtitle: "How we collect, use, and protect your data.",
        icon: <Shield size={28} />,
        content: renderPrivacy()
      };
      case "terms": return {
        title: "Terms of Service",
        subtitle: "The rules and conditions for using the platform.",
        icon: <FileText size={28} />,
        content: renderTerms()
      };
      case "contact": return {
        title: "Contact Support",
        subtitle: "We're here to help you succeed.",
        icon: <Mail size={28} />,
        content: renderContact()
      };
      case "faq": return {
        title: "Frequently Asked Questions",
        subtitle: "Answers to common questions about the platform.",
        icon: <HelpCircle size={28} />,
        content: renderFAQ()
      };
      default: return {
        title: "Our Story",
        subtitle: "Why we built Data Obits Institute — and what makes us different.",
        icon: <BookOpen size={28} />,
        content: renderAbout()
      };
    }
  };

  const pageData = getPageData();

  return (
    <div className="min-h-screen bg-brand-bg font-sans">

      {/* Navbar */}
      <nav className="flex h-16 items-center justify-between border-b border-brand-border bg-white/90 backdrop-blur-md px-4 md:px-8 sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-brand-navy">
          <img src="/logo.png" alt="Data Obits Institute" className="w-8 h-8 object-contain" />
          Data Obits <span className="font-normal text-brand-muted text-xs mt-1 hidden sm:inline">Institute</span>
        </Link>
      </nav>

      {/* Content Area */}
      <div className="w-full max-w-5xl mx-auto md:px-6 py-6 md:py-16">
        <div className="bg-white md:rounded-3xl md:shadow-sm md:border md:border-brand-border overflow-hidden">

          {/* Minimal gradient hero — navy shift slightly toward dataobits.com.ng */}
          <div className="relative bg-gradient-to-br from-[#0B1B33] via-[#12294F] to-[#1A3A6E] px-5 py-10 md:px-16 md:py-14">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-12 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10">
              <p className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-brand-pale/70 mb-3">
                Home <span className="opacity-50">/</span> {pageData.title}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/10 border border-white/20 text-cyan-300 flex items-center justify-center flex-shrink-0">
                  {pageData.icon}
                </div>
                <div>
                  <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight leading-tight">{pageData.title}</h1>
                  <p className="text-xs md:text-sm text-brand-pale/80 mt-1 max-w-2xl">{pageData.subtitle}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="p-5 md:p-12 lg:p-16">
            {pageData.content}
          </div>

        </div>
      </div>

    </div>
  );
}
