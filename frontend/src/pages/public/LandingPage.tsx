import { Link, useNavigate } from "react-router-dom";
import { 
  GraduationCap, ArrowRight, Star, Users, BookOpen, Clock, 
  CheckCircle, Loader2, Lock, X, ShieldCheck, Quote, 
  Target, Zap, Briefcase, Award, TrendingUp, Code2 
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import api from "../../lib/api";

// --- REVEAL ANIMATION COMPONENT (For Scroll effects) ---
const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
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

export default function LandingPage() {
  const navigate = useNavigate();
  const [topCourses, setTopCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);

  useEffect(() => {
    api.get('/public-courses/')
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

  const fallbackImages = [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
  ];

  const getImageUrl = (course: any, index: number) => {
    if (course.image) {
      if (course.image.startsWith('http')) return course.image;
      const hostname = window.location.hostname;
      const backendHost = hostname === 'localhost' || hostname === '127.0.0.1' ? 'http://127.0.0.1:8000' : `http://${hostname}:8000`;
      return `${backendHost}${course.image.startsWith('/') ? '' : '/'}${course.image}`;
    }
    return fallbackImages[index % fallbackImages.length];
  };

  const handleCourseClick = (course: any) => {
    const token = localStorage.getItem('access_token');
    if (token) navigate(`/app/courses/${course.slug}`);
    else setSelectedCourse(course);
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans overflow-x-hidden">
      
      {/* LOGIN PROMPT MODAL */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button onClick={() => setSelectedCourse(null)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"><X size={20}/></button>
            <div className="w-16 h-16 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-4"><Lock size={28} /></div>
            <h3 className="text-xl font-bold text-brand-navy text-center mb-2">Unlock This Course</h3>
            <p className="text-sm text-brand-muted text-center mb-6">To access <strong className="text-brand-navy">{selectedCourse.title}</strong>, please log in or create a free account.</p>
            <div className="flex flex-col gap-3">
              <Link to="/login" className="btn-primary w-full py-3 rounded-xl text-center">Log In</Link>
              <Link to="/register" className="btn-secondary w-full py-3 rounded-xl text-center">Create Free Account</Link>
            </div>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="flex h-16 md:h-20 items-center justify-between border-b border-brand-border bg-white/90 backdrop-blur-md px-4 md:px-8 sticky top-0 z-50">
        <div className="flex items-center gap-2 text-lg md:text-xl font-bold text-brand-navy">
          <div className="flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded bg-brand-blue text-white text-sm md:text-base">D</div>
          Data Obits <span className="font-normal text-brand-muted text-xs md:text-sm mt-1 md:mt-2">Institute</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-brand-text">
          <a href="#" className="text-brand-blue border-b-2 border-brand-blue pb-1">Home</a>
          <a href="#courses" className="hover:text-brand-blue transition-colors">Courses</a>
          <a href="#how-it-works" className="hover:text-brand-blue transition-colors">How It Works</a>
          <a href="#about" className="hover:text-brand-blue transition-colors">Why Us</a>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <Link to="/login" className="px-3 py-1.5 text-xs md:text-sm md:px-4 md:py-2 font-medium text-brand-navy bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">Login</Link>
          <Link to="/register" className="px-3 py-1.5 text-xs md:text-sm md:px-4 md:py-2 font-medium text-white bg-brand-blue rounded-lg hover:bg-blue-700 transition-colors">Register</Link>
        </div>
      </nav>

      {/* FULL WIDTH HERO SECTION */}
      <section className="relative w-full min-h-[350px] md:min-h-[650px] flex items-center">
        
        {/* --- MP4 VIDEO BACKGROUND --- */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#EDF3FF]">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover object-center md:object-[center_30%] opacity-100">
            <source src="/hero-background.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/80 via-20% to-transparent md:via-brand-bg/70 md:via-15% pointer-events-none z-10"></div>
        </div>

        {/* Content Container */}
        <div className="mx-auto max-w-7xl w-full px-4 md:px-8 relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center py-6 md:py-16">
          
          {/* HERO TEXT REVEAL */}
          <div className="max-w-xl animate-[slideUp_1s_ease-out]">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur border border-brand-border px-3 md:px-4 py-1 md:py-1.5 text-[10px] md:text-xs font-semibold text-brand-blue mb-2 md:mb-6 shadow-sm">
              <GraduationCap size={12} className="md:w-4 md:h-4" /> Learn • Practice • Build Your Future
            </div>
            
            {/* Removed italic from the platform name here */}
            <h1 className="font-display text-3xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] text-brand-navy mb-2 md:mb-6">
              Welcome to <br />
              <span className="text-brand-blue">Data Obits Institute</span>
            </h1>
            
            <p className="text-sm md:text-lg text-brand-text mb-4 md:mb-8 leading-relaxed">
              Gain in-demand data skills, work on real projects, and build a brighter future in technology.
            </p>
            
            <div className="flex flex-row gap-3 md:gap-4 mb-6 md:mb-12">
              <Link to="/register" className="inline-flex items-center justify-center flex-1 md:flex-none px-4 md:px-8 py-2 md:py-3.5 text-xs md:text-base font-medium text-white bg-brand-blue rounded-lg shadow-lg shadow-brand-blue/30 hover:bg-blue-700 transition-all hover:scale-105">
                Get Started Free <ArrowRight size={14} className="ml-1.5 md:ml-2 md:w-[18px] md:h-[18px]"/>
              </Link>
              <Link to="/app/courses" className="inline-flex items-center justify-center flex-1 md:flex-none px-4 md:px-8 py-2 md:py-3.5 text-xs md:text-base font-medium text-brand-navy bg-white/80 backdrop-blur border border-white/50 rounded-lg hover:bg-white transition-all">
                Explore Courses
              </Link>
            </div>
            
            {/* STATS */}
            <div className="grid grid-cols-3 gap-2 md:flex md:items-center md:gap-8 border-t border-brand-border/60 pt-4 md:pt-6">
              <div className="flex flex-col md:flex-row items-center gap-1 md:gap-3 text-center md:text-left">
                <div className="p-1.5 md:p-2 bg-white/60 backdrop-blur rounded-lg text-brand-blue shadow-sm"><Users size={16} className="md:w-5 md:h-5" /></div>
                <div><div className="font-bold text-brand-navy text-sm md:text-lg">10,000+</div><div className="text-[9px] md:text-xs text-brand-muted">Learners</div></div>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-1 md:gap-3 text-center md:text-left">
                <div className="p-1.5 md:p-2 bg-white/60 backdrop-blur rounded-lg text-brand-blue shadow-sm"><BookOpen size={16} className="md:w-5 md:h-5" /></div>
                <div><div className="font-bold text-brand-navy text-sm md:text-lg">50+</div><div className="text-[9px] md:text-xs text-brand-muted">Courses</div></div>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-1 md:gap-3 text-center md:text-left">
                <div className="p-1.5 md:p-2 bg-white/60 backdrop-blur rounded-lg text-brand-blue shadow-sm"><Star size={16} className="md:w-5 md:h-5" /></div>
                <div><div className="font-bold text-brand-navy text-sm md:text-lg">4.8/5</div><div className="text-[9px] md:text-xs text-brand-muted">Satisfaction</div></div>
              </div>
            </div>
          </div>

          {/* Access Account Card */}
          <div className="hidden lg:flex justify-end items-center h-full animate-[slideUp_1.2s_ease-out]">
            <div className="card p-6 w-full max-w-[320px] bg-white/95 backdrop-blur-xl shadow-2xl border border-white/50 relative hover:-translate-y-1 transition-transform duration-300">
              <h3 className="text-lg font-bold mb-1 text-brand-navy">Access Account</h3>
              <p className="text-[11px] text-brand-muted mb-5">Login to start learning</p>
              <Link to="/login" className="block text-center w-full mb-2 py-2 text-sm font-medium text-white bg-brand-blue rounded-lg hover:bg-blue-700 transition-colors">Student Login</Link>
              <Link to="/register" className="block text-center w-full mb-4 py-2 text-sm font-medium text-brand-navy bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">Register</Link>
              <div className="relative flex items-center justify-center mb-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-brand-border"></div></div>
                <span className="relative px-2 bg-white text-[10px] text-brand-muted uppercase">Or</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-1.5 text-xs font-medium text-brand-navy bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">Google</button>
                <button className="py-1.5 text-xs font-medium text-brand-navy bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">Microsoft</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. THE TRANSFORMATION */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 bg-white relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal delay={0}>
            <div>
              <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-bold mb-4">
                The Reality of Tech Learning
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-6 leading-tight">
                Why do 80% of tech learners <span className="text-red-500 italic">give up?</span>
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <X className="text-red-500 mt-1 flex-shrink-0" size={20} />
                  <p className="text-brand-text"><strong>Information Overload:</strong> Drowning in endless YouTube tutorials without a structured path.</p>
                </li>
                <li className="flex items-start gap-3">
                  <X className="text-red-500 mt-1 flex-shrink-0" size={20} />
                  <p className="text-brand-text"><strong>The Illusion of Competence:</strong> Watching videos and nodding along, but freezing when asked to write a real SQL query.</p>
                </li>
                <li className="flex items-start gap-3">
                  <X className="text-red-500 mt-1 flex-shrink-0" size={20} />
                  <p className="text-brand-text"><strong>Zero Portfolio:</strong> Finishing a "course" but having nothing to show a hiring manager except a PDF certificate.</p>
                </li>
              </ul>
              <div className="bg-green-50 border border-green-100 p-6 rounded-2xl">
                <h3 className="font-bold text-green-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} /> The Data Obits Fix
                </h3>
                <p className="text-sm text-green-800">
                  We don't sell videos. We sell transformation. We enforce strict sequential unlocking, force you to write real code, and make you build a portfolio you can defend in an interview.
                </p>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={200}>
            <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Stressed student vs successful team" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-medium text-lg italic font-display">"I stopped watching tutorials and started building real projects. That's when everything changed."</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section id="how-it-works" className="bg-brand-pale/50 py-16 md:py-24 relative z-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">Your Roadmap to Competence</h2>
              <p className="text-brand-muted max-w-2xl mx-auto">We don't just hand you content. We guide you through a structured, three-phase transformation.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-brand-border z-0"></div>

            <Reveal delay={0}>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-white border-4 border-brand-blue rounded-full flex items-center justify-center shadow-lg mb-6 relative">
                  <Target className="text-brand-blue" size={36} />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-navy text-white font-bold rounded-full flex items-center justify-center text-sm border-2 border-white">1</div>
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-3">Enroll & Focus</h3>
                <p className="text-sm text-brand-text leading-relaxed">Choose your pathway. We give you a focused schedule and a clear starting point. No more guessing what to learn.</p>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-white border-4 border-brand-blue rounded-full flex items-center justify-center shadow-lg mb-6 relative">
                  <Code2 className="text-brand-blue" size={36} />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-navy text-white font-bold rounded-full flex items-center justify-center text-sm border-2 border-white">2</div>
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-3">Learn & Prove</h3>
                <p className="text-sm text-brand-text leading-relaxed">Go through interactive lessons. You cannot skip ahead. You must pass rigorous assessments to prove you actually understand the material.</p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-white border-4 border-brand-blue rounded-full flex items-center justify-center shadow-lg mb-6 relative">
                  <Briefcase className="text-brand-blue" size={36} />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-navy text-white font-bold rounded-full flex items-center justify-center text-sm border-2 border-white">3</div>
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-3">Build & Graduate</h3>
                <p className="text-sm text-brand-text leading-relaxed">Complete your final capstone project. Graduate with a job-ready portfolio, a verified certificate, and undeniable confidence.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. TOP COURSES (DYNAMIC) */}
      <section id="courses" className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 bg-white relative z-20">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
            <div>
              <div className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-2">Featured Pathways</div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy">Start Your Journey</h2>
              <p className="text-brand-muted mt-2 max-w-xl">Explore our most recently added industry-aligned courses. Click any course to begin.</p>
            </div>
            <Link to="/login" className="text-brand-blue font-semibold flex items-center gap-1 text-sm hover:underline whitespace-nowrap">View All Courses <ArrowRight size={16}/></Link>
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
                    <h3 className="text-xl font-bold text-brand-navy mb-3 line-clamp-2 group-hover:text-brand-blue transition-colors">{course.title}</h3>
                    <p className="text-sm text-brand-text mb-6 leading-relaxed line-clamp-3 flex-1">{course.description || "Start this course to learn practical skills and master the concepts required for real-world application."}</p>
                    
                    <div className="flex flex-wrap gap-y-2 justify-between items-center text-xs font-medium text-brand-muted border-t border-brand-border/60 pt-4 mt-auto">
                      <span className="flex items-center gap-1.5">
                        <BookOpen size={14}/> {course.module_count || 0} Modules
                      </span>
                      <span className="flex items-center gap-1.5">
                        <CheckCircle size={14}/> {course.lesson_count || 0} Lessons
                      </span>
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

      {/* 4. WHY CHOOSE US */}
      <section id="about" className="bg-brand-navy py-16 md:py-24 relative z-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        
        <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
          <Reveal>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">Why Choose Data Obits Institute?</h2>
              <p className="text-brand-pale max-w-2xl mx-auto">We are not just another video library. We are an ecosystem designed to force competence.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <ShieldCheck size={32} />, title: "Strict Sequential Unlocking", desc: "We don't let you skip the basics. You must pass your assessments to unlock the next module." },
              { icon: <Code2 size={32} />, title: "Practical Rigor", desc: "No passive watching. You are forced to write code, solve problems, and build real-world projects." },
              { icon: <Users size={32} />, title: "Expert Mentorship", desc: "Stuck on a concept? Schedule a practical session with industry experts for direct clarity." },
              { icon: <Award size={32} />, title: "Verified Certification", desc: "Our certificates are issued only after you have proven your competence through assessments." },
              { icon: <TrendingUp size={32} />, title: "Portfolio Building", desc: "Graduate with a diverse range of real-world projects you can defend in any interview." },
              { icon: <Zap size={32} />, title: "Structured Pathway", desc: "A focused schedule with a clear starting and ending point. No more guessing what to learn." }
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

      {/* 5. TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 bg-white relative z-20">
        <Reveal>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-navy mb-4">What Our Students Say</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">Don't just take our word for it. Here is what the Data Obits community is saying.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Chidi O.", role: "Data Analyst", seed: "Chidi", bg: "b6e3f4", text: "I was stuck in the tutorial loop for 6 months. Data Obits forced me to actually build. The capstone project got me my first interview." },
            { name: "Aisha M.", role: "Career Switcher", seed: "Aisha", bg: "ffd5dc", text: "The strict unlocking seemed annoying at first, but it forced me to master the basics. I now understand SQL better than I ever thought possible." },
            { name: "Tunde A.", role: "Upskilling Professional", seed: "Tunde", bg: "c0aede", text: "The expert sessions changed everything for me. Knowing I could get direct feedback when stuck gave me the confidence to keep going." }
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

      {/* PROMOTIONAL BANNER */}
      <section className="bg-brand-deepNavy py-12 md:py-20 px-4 md:px-8 text-center relative z-20">
        <Reveal>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
            Join thousands of learners already building their data skills with Data Obits Institute.
          </h2>
          <div className="flex justify-center mb-8">
            <Link to="/register" className="btn-primary py-3 px-8 text-base md:text-lg shadow-lg shadow-brand-blue/30 inline-flex items-center gap-2 rounded-xl bg-brand-blue hover:bg-blue-600 hover:scale-105 transition-all">
              Start Your Transformation <ArrowRight size={20} />
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-brand-pale text-sm font-medium">
            <span className="flex items-center gap-2"><ShieldCheck size={18} className="text-cyan-400"/> Learn from experts</span>
            <span className="flex items-center gap-2"><Award size={18} className="text-cyan-400"/> Get certified</span>
            <span className="flex items-center gap-2"><TrendingUp size={18} className="text-cyan-400"/> Advance your career</span>
          </div>
        </Reveal>
      </section>

      {/* PROFESSIONAL FOOTER */}
      <footer className="bg-brand-deepNavy pt-16 pb-8 relative z-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 text-xl font-bold text-white mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-brand-blue text-white">D</div>
                Data Obits <span className="font-normal text-brand-pale text-sm mt-2">Institute</span>
              </div>
              <p className="text-brand-pale text-sm leading-relaxed mb-6">
                Turning beginners into job-ready data professionals through industry-aligned pathways, capstones, and real-world projects.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-brand-blue transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-brand-blue transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-brand-blue transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                </a>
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
    </div>
  );
}