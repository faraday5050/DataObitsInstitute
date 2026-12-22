import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { 
  BookOpen, AlertCircle, GraduationCap, BarChart2, 
  CheckCircle2, ChevronDown, Award, Target, ShieldCheck, 
  Layers, ArrowRight, Sparkles, Search, Database, Zap, Star, TrendingUp, Filter, Users, Briefcase, Rocket, HeartHandshake,
  Clock, X
} from "lucide-react";

// --- BUBBLE COMPONENT ---
const HeroBubbles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-brand-blue/10 border border-brand-blue/20 rounded-full blur-[6px] animate-[drift_25s_ease-in-out_infinite_alternate]"></div>
    <div className="absolute top-[15%] left-[5%] w-20 h-20 bg-blue-400/10 border border-blue-400/20 rounded-full blur-[1px] animate-[float-random-1_14s_ease-in-out_infinite]"></div>
    <div className="absolute bottom-[10%] right-[10%] w-32 h-32 bg-cyan-400/10 border border-cyan-400/20 rounded-full blur-[2px] animate-[float-random-2_18s_ease-in-out_infinite_2s]"></div>
    <div className="absolute top-[50%] right-[35%] w-10 h-10 bg-brand-pale/10 border border-brand-pale/20 rounded-full animate-[float-random-3_12s_ease-in-out_infinite_1s]"></div>
    <div className="absolute top-0 right-1/4 w-[30rem] h-[30rem] bg-brand-blue/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-0 left-1/4 w-[30rem] h-[30rem] bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
  </div>
);

// --- SKELETON COMPONENTS ---
const SkeletonValueCard = () => (
  <div className="card bg-white border border-gray-200 p-6 shadow-sm animate-pulse">
    <div className="w-12 h-12 bg-gray-200 rounded-xl mb-4"></div>
    <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
    <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
    <div className="h-3 bg-gray-200 rounded w-4/5"></div>
  </div>
);

const SkeletonCourseCard = () => (
  <div className="card flex flex-col p-0 overflow-hidden border border-gray-200 shadow-sm animate-pulse">
    <div className="h-32 bg-gray-200 w-full"></div>
    <div className="p-5 flex-1 flex flex-col bg-white">
      <div className="flex justify-between items-start mb-2 gap-2">
        <div className="h-6 bg-gray-200 rounded w-3/4"></div>
        <div className="h-6 bg-gray-200 rounded w-16"></div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 bg-gray-200 rounded w-full"></div>
        <div className="h-3 bg-gray-200 rounded w-5/6"></div>
      </div>
      <div className="flex items-center gap-4 mb-4 border-b border-gray-100 pb-3">
        <div className="h-3 bg-gray-200 rounded w-20"></div>
        <div className="h-3 bg-gray-200 rounded w-20"></div>
      </div>
      <div className="mt-auto h-10 bg-gray-200 rounded-lg w-full"></div>
    </div>
  </div>
);

export default function CourseCatalog() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [comingSoonCourse, setComingSoonCourse] = useState<any>(null);

  const coursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.get('/courses/')
      .then(res => {
        const courseData = res.data.results ? res.data.results : res.data;
        setCourses(courseData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load courses:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  const scrollToCourses = () => {
    coursesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredCourses = courses.filter((course: any) => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (course.description && course.description.toLowerCase().includes(searchQuery.toLowerCase()));
      
    const matchesFilter = activeFilter === "All" || 
      (activeFilter === "Data" && course.title.includes("Data")) ||
      (activeFilter === "Analytics" && course.title.includes("Analytics"));
      
    return matchesSearch && matchesFilter;
  });

  // --- SKELETON LOADING STATE ---
  if (loading) {
    return (
      <div className="fade-in max-w-[1400px] mx-auto pb-20">
        <div className="relative mb-8 rounded-3xl overflow-hidden bg-gray-200 border border-gray-300 min-h-[250px] animate-pulse">
          <div className="relative z-10 p-6 md:p-12 flex flex-col md:flex-row justify-between items-center gap-6 h-full">
            <div className="max-w-2xl flex-1">
              <div className="h-6 bg-gray-300 rounded-full w-40 mb-4"></div>
              <div className="h-10 bg-gray-300 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6 mb-6"></div>
              <div className="h-10 bg-gray-300 rounded w-48"></div>
            </div>
            <div className="hidden md:block w-60 h-60 bg-gray-300 rounded-full opacity-50"></div>
          </div>
        </div>

        <div className="mb-12 animate-pulse">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
            <div className="h-6 bg-gray-200 rounded w-64"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <SkeletonValueCard key={i} />
            ))}
          </div>
        </div>

        <div className="mb-8 animate-pulse">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
            <div>
              <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-72"></div>
            </div>
            <div className="h-10 bg-gray-200 rounded-lg w-64"></div>
          </div>
          <div className="flex gap-2 mb-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-8 bg-gray-200 rounded-full w-20"></div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <SkeletonCourseCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) return <div className="p-8 text-center text-red-500 flex justify-center gap-2"><AlertCircle/> Failed to load courses.</div>;

  return (
    <div className="fade-in max-w-[1400px] mx-auto pb-20">

      {/* COMING SOON MODAL */}
      {comingSoonCourse && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setComingSoonCourse(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="w-16 h-16 bg-brand-pale text-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock size={28} />
            </div>
            <h3 className="text-xl font-bold text-brand-navy text-center mb-2">Coming Soon</h3>
            <p className="text-sm text-brand-muted text-center mb-6">
              <strong className="text-brand-navy">{comingSoonCourse.title}</strong> is being built right now. Check back soon — or explore our available courses in the meantime.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setComingSoonCourse(null)}
                className="btn-primary w-full py-3 rounded-xl text-center"
              >
                Browse Available Courses
              </button>
              <button
                onClick={() => setComingSoonCourse(null)}
                className="btn-secondary w-full py-3 rounded-xl text-center"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1. HERO SECTION */}
      <div className="relative mb-8 rounded-3xl overflow-hidden bg-brand-navy border border-brand-blue/30 shadow-[0_0_50px_rgba(48,72,245,0.15)] group">
        <HeroBubbles />
        
        <div className="relative z-10 p-6 md:p-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="max-w-2xl flex-1">
            <div className="inline-flex items-center gap-2 bg-brand-blue/20 border border-brand-blue/30 text-brand-pale px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest mb-3 shadow-[0_0_15px_rgba(48,72,245,0.5)]">
              <Sparkles size={12} className="text-cyan-400 md:w-3.5 md:h-3.5"/> Acquire Elite Skills
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight animate-[slideUp_0.5s_ease-out]">
              Forge Your <br/> 
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue drop-shadow-[0_0_20px_rgba(48,72,245,0.8)] tracking-tight">
                Data Arsenal
              </span>
            </h1>
            
            <p className="text-brand-pale text-xs md:text-sm leading-relaxed mb-5 animate-[slideUp_0.6s_ease-out] max-w-xl">
              Equip yourself with the tools of the trade. Master SQL, Excel, Power BI, and Python through sequential, industry-aligned pathways designed to transition you from novice to expert.
            </p>
            
            <div className="flex flex-wrap gap-4 animate-[slideUp_0.7s_ease-out]">
              <button 
                onClick={scrollToCourses}
                className="btn-primary py-2.5 px-6 rounded-xl text-xs md:text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(48,72,245,0.5)] hover:shadow-[0_0_30px_rgba(48,72,245,0.8)] hover:-translate-y-0.5 transition-all font-bold"
              >
                View Available Courses <ChevronDown size={16}/>
              </button>
            </div>
          </div>
          
          <div className="hidden md:flex w-60 h-60 relative animate-[float_5s_ease-in-out_infinite]">
             <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/30 to-cyan-400/20 rounded-full blur-3xl"></div>
             <div className="absolute inset-4 border-2 border-dashed border-brand-blue/40 rounded-full animate-[spin_20s_linear_infinite]"></div>
             <div className="absolute inset-12 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse] bg-white/5 backdrop-blur-sm"></div>
             
             <div className="absolute top-2 left-6 p-2 bg-brand-navy border border-brand-blue/50 rounded-lg shadow-[0_0_15px_rgba(48,72,245,0.5)] animate-[float-random-1_6s_ease-in-out_infinite]">
                <Database size={18} className="text-cyan-400" />
             </div>
             <div className="absolute bottom-6 right-2 p-2 bg-brand-navy border border-yellow-500/50 rounded-lg shadow-[0_0_15px_rgba(234,179,8,0.3)] animate-[float-random-2_7s_ease-in-out_infinite_1s]">
                <Zap size={18} className="text-yellow-400" />
             </div>
             <div className="absolute top-1/3 right-0 p-1.5 bg-brand-navy border border-pink-500/50 rounded-lg shadow-[0_0_15px_rgba(236,72,153,0.3)] animate-[float-random-3_8s_ease-in-out_infinite_2s]">
                <Star size={14} className="text-pink-400" />
             </div>
             
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-brand-blue rounded-2xl rotate-12 flex items-center justify-center shadow-[0_0_40px_rgba(48,72,245,0.6)]">
                   <ShieldCheck size={32} className="text-white -rotate-12" />
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* 2. VALUE PROPOSITION */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <HeartHandshake className="text-brand-blue" size={20} />
          <h3 className="text-xl font-bold text-brand-navy">Why Learn With Data Obits Institute?</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card bg-white border border-brand-border p-6 shadow-sm hover:shadow-md hover:border-brand-blue transition-all group">
            <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Briefcase size={24} />
            </div>
            <h4 className="font-bold text-brand-navy mb-2">Portfolio-Ready</h4>
            <p className="text-xs text-brand-muted leading-relaxed">Build real-world projects that impress hiring managers and prove your practical skills.</p>
          </div>
          <div className="card bg-white border border-brand-border p-6 shadow-sm hover:shadow-md hover:border-brand-blue transition-all group">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Award size={24} />
            </div>
            <h4 className="font-bold text-brand-navy mb-2">Certified Skills</h4>
            <p className="text-xs text-brand-muted leading-relaxed">Earn industry-recognized certificates upon successful completion of each pathway.</p>
          </div>
          <div className="card bg-white border border-brand-border p-6 shadow-sm hover:shadow-md hover:border-brand-blue transition-all group">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Rocket size={24} />
            </div>
            <h4 className="font-bold text-brand-navy mb-2">Career Acceleration</h4>
            <p className="text-xs text-brand-muted leading-relaxed">Our curriculum is aligned with current industry demands to fast-track your career.</p>
          </div>
          <div className="card bg-white border border-brand-border p-6 shadow-sm hover:shadow-md hover:border-brand-blue transition-all group">
            <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Users size={24} />
            </div>
            <h4 className="font-bold text-brand-navy mb-2">Expert Community</h4>
            <p className="text-xs text-brand-muted leading-relaxed">Join a network of learners and mentors dedicated to data excellence and growth.</p>
          </div>
        </div>
      </div>

      {/* 3. SEARCH & FILTER SECTION */}
      <div ref={coursesRef} className="mb-8 scroll-mt-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
          <div>
            <h3 className="text-2xl font-bold text-brand-navy mb-1">Course Catalogue</h3>
            <p className="text-sm text-brand-muted">Discover and filter our industry-aligned curriculum.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 text-brand-muted" size={16} />
              <input 
                type="text" 
                placeholder="Search courses..." 
                className="input-field pl-9 py-2 text-sm w-full bg-white shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {["All", "Data", "Analytics"].map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                activeFilter === filter 
                  ? "bg-brand-blue text-white shadow-md" 
                  : "bg-white text-brand-muted border border-brand-border hover:border-brand-blue"
              }`}
            >
              {filter}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 text-xs text-brand-muted">
             <Filter size={14}/> {filteredCourses.length} Results
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="card text-center p-12 border-dashed border-2 bg-gray-50/50">
            <Search size={32} className="mx-auto text-gray-300 mb-3" />
            <h3 className="text-lg font-bold text-brand-navy mb-1">No courses found</h3>
            <p className="text-sm text-brand-muted">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCourses.map((course: any) => {
              const isComingSoon = course.coming_soon === true;
              return (
                <div
                  key={course.id}
                  onClick={() => isComingSoon && setComingSoonCourse(course)}
                  className={`card group flex flex-col p-0 overflow-hidden border border-brand-border shadow-sm transition-all duration-300 ${
                    isComingSoon
                      ? 'cursor-pointer hover:shadow-md'
                      : 'hover:shadow-lg hover:-translate-y-1'
                  }`}
                >
                  <div className="h-32 relative bg-gray-100 flex items-center justify-center overflow-hidden">
                    {course.image ? (
                      <img
                        src={course.image.startsWith('http') ? course.image : `http://127.0.0.1:8000${course.image}`}
                        alt={course.title}
                        className={`w-full h-full object-cover transition-transform duration-500 ${
                          isComingSoon ? 'opacity-60' : 'group-hover:scale-105'
                        }`}
                      />
                    ) : (
                      <div className="flex gap-2 text-gray-300">
                        <BarChart2 size={24} />
                        <GraduationCap size={24} />
                      </div>
                    )}

                    {isComingSoon && (
                      <div className="absolute top-3 right-3 z-10">
                        <span className="inline-flex items-center gap-1 bg-brand-navy text-cyan-300 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-[0_0_15px_rgba(48,72,245,0.6)] border border-cyan-400/40">
                          <Clock size={10} /> Coming Soon
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col bg-white">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <h4 className={`font-bold text-lg leading-tight line-clamp-2 ${
                        isComingSoon ? 'text-brand-navy/70' : 'text-brand-navy group-hover:text-brand-blue transition-colors'
                      }`}>
                        {course.title}
                      </h4>

                      <span className={`text-sm font-black px-3 py-1.5 rounded-lg whitespace-nowrap flex-shrink-0 shadow-sm ${
                        course.price > 0
                          ? 'bg-green-100 text-green-700 border border-green-200'
                          : 'bg-blue-100 text-brand-blue border border-blue-200'
                      }`}>
                        {course.price > 0 ? `₦${Number(course.price).toLocaleString()}` : 'Free'}
                      </span>
                    </div>

                    <p className="text-xs text-brand-muted mb-4 line-clamp-2 flex-1 leading-relaxed">
                      {course.description || "Start this course to learn practical skills, build projects, and master the concepts required for real-world application."}
                    </p>

                    <div className="flex items-center gap-4 text-xs font-medium text-brand-muted mb-4 border-b border-gray-100 pb-3">
                      <span className="flex items-center gap-1.5"><BookOpen size={14}/> {course.modules?.length || 0} Modules</span>
                      <span className="flex items-center gap-1.5">
                        <Layers size={14}/>
                        {course.modules?.reduce((sum: number, m: any) => sum + (m.lessons?.length || 0), 0) || 0} Lessons
                      </span>
                    </div>

                    {isComingSoon ? (
                      <div className="mt-auto w-full py-2.5 bg-brand-pale text-brand-blue border border-brand-blue/30 rounded-lg text-sm font-bold text-center flex items-center justify-center gap-2 cursor-not-allowed opacity-80">
                        <Clock size={16} /> Coming Soon
                      </div>
                    ) : (
                      <Link
                        to={`/app/courses/${course.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-auto w-full py-2.5 bg-gray-50 text-brand-navy border border-gray-200 rounded-lg text-sm font-bold text-center hover:bg-brand-navy hover:text-white transition-colors block flex items-center justify-center gap-2"
                      >
                        View Course <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. DYNAMIC CAPSTONE BANNER */}
      <div className="mt-16 bg-gradient-to-r from-brand-navy to-[#1a2e5e] rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-2xl border border-brand-blue/30">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 opacity-10">
          <Target size={250} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-2/3">
            <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
              <Award className="text-cyan-400" size={28} />
              Ready to Prove Your Skills?
            </h2>
            <p className="text-brand-pale text-sm leading-relaxed max-w-3xl">
              Don't just learn the theory. Apply your knowledge to our industry-grade Capstone Projects. Build a portfolio that stands out, solve real-world data problems, and earn your certification.
            </p>
          </div>
          <div className="md:w-1/3 flex justify-end w-full">
            <Link to="/app/capstones" className="btn-primary py-3 px-8 text-sm shadow-[0_0_20px_rgba(48,72,245,0.4)] hover:shadow-[0_0_30px_rgba(48,72,245,0.7)] transition-all flex items-center gap-2 whitespace-nowrap bg-brand-blue border-2 border-brand-blue hover:bg-transparent hover:text-brand-blue">
               Explore Capstones <ArrowRight size={18}/>
            </Link>
          </div>
        </div>
      </div>

      {/* 5. EXPANDING CURRICULUM */}
      <div className="mt-12 pt-8 border-t border-brand-border">
        <h3 className="text-xl font-bold text-brand-navy mb-2">Expanding Curriculum</h3>
        <p className="text-sm text-brand-muted mb-6">We are continuously developing advanced learning pathways to further your technical expertise.</p>
        <div className="flex flex-wrap gap-4">
           <div className="bg-white border border-brand-border rounded-xl p-4 flex items-center gap-3 text-sm font-bold text-brand-navy shadow-sm hover:border-brand-blue transition-colors cursor-default">
             <div className="p-2 bg-blue-50 text-brand-blue rounded-lg"><Target size={18}/></div> Data Science
           </div>
           <div className="bg-white border border-brand-border rounded-xl p-4 flex items-center gap-3 text-sm font-bold text-brand-navy shadow-sm hover:border-brand-blue transition-colors cursor-default">
             <div className="p-2 bg-blue-50 text-brand-blue rounded-lg"><BarChart2 size={18}/></div> Machine Learning
           </div>
           <div className="bg-white border border-brand-border rounded-xl p-4 flex items-center gap-3 text-sm font-bold text-brand-navy shadow-sm hover:border-brand-blue transition-colors cursor-default">
             <div className="p-2 bg-blue-50 text-brand-blue rounded-lg"><Award size={18}/></div> Advanced Analytics
           </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float-random-1 {
          0% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -60px) scale(1.1); }
          66% { transform: translate(-20px, -30px) scale(0.9); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes float-random-2 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, 50px) scale(1.2); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes float-random-3 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, 40px) scale(0.8); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes drift {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-45%, -55%) rotate(15deg); }
        }
      `}</style>
    </div>
  );
}
