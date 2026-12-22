import { useEffect, useState } from "react";
import { useParams, Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../../lib/api";
import PaystackPop from '@paystack/inline-js';
import { ChevronRight, PlayCircle, BookOpen, AlertCircle, Lock, CheckCircle, Award, ClipboardList, Flame, ShieldCheck, X, CreditCard, Trophy, Clock } from "lucide-react";

// --- SKELETON COMPONENTS ---
const SkeletonModule = () => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm animate-pulse">
    <div className="w-full flex items-center justify-between p-5 bg-white">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-gray-200"></div>
        <div>
          <div className="h-5 bg-gray-200 rounded w-48 mb-2"></div>
          <div className="flex gap-2">
            <div className="h-3 bg-gray-200 rounded w-16"></div>
            <div className="h-3 bg-gray-200 rounded w-20"></div>
          </div>
        </div>
      </div>
      <div className="w-5 h-5 bg-gray-200 rounded"></div>
    </div>
  </div>
);

export default function CourseView() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [course, setCourse] = useState<any>(null);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [loading, setLoading] = useState(true);
  const [expandedModule, setExpandedModule] = useState<number | null>(null);
  
  const [showPayModal, setShowPayModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [capstoneProject, setCapstoneProject] = useState<any>(null);
  const [isCapstoneUnlocked, setIsCapstoneUnlocked] = useState(false);

  const fetchCourseData = () => {
    Promise.all([
      api.get('/courses/'),
      api.get('/completed-lessons/'),
      api.get('/enrollments/'),
      api.get('/projects/'),          
      api.get('/student-progress/')   
    ]).then(async ([coursesRes, progressRes, enrollRes, projectsRes, progRes]) => {
      const data = coursesRes.data.results ? coursesRes.data.results : coursesRes.data;
      const found = data.find((c: any) => c.slug === slug);
      
      if (found && found.modules && found.modules.length > 0 && expandedModule === null) {
         setExpandedModule(found.modules[0].id);
      }
      setCourse(found);
      setCompletedLessons(progressRes.data);

      const enrollments = enrollRes.data.results ? enrollRes.data.results : enrollRes.data;
      const currentEnrollment = enrollments.find((e: any) => e.course_title === found.title);
      
      if (currentEnrollment) {
        setIsEnrolled(true);
        setIsPaid(currentEnrollment.is_paid);
      }

      const projects = projectsRes.data.results ? projectsRes.data.results : projectsRes.data;
      const myProject = projects.find((p: any) => p.course === found.id);
      if (myProject) setCapstoneProject(myProject);

      const progressList = progRes.data.results ? progRes.data.results : progRes.data;
      const courseProgress = progressList.find((p: any) => p.id === found.id);
      if (courseProgress) {
        setIsCapstoneUnlocked(courseProgress.is_capstone_unlocked);
      }
      
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchCourseData();
  }, [slug]);

  const handlePayClick = async () => {
    setIsProcessing(true);
    try {
      const res = await api.post('/payments/initialize/', { 
        course_id: course.id
      });
      
      if (res.data.access_code) {
        const paystack = new PaystackPop();
        paystack.newTransaction({
          key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || "pk_test_your_public_key_here",
          email: res.data.email || "student@example.com",
          amount: Number(course.price) * 100, 
          accessCode: res.data.access_code,
          onSuccess: async (transaction: any) => {
            try {
              await api.post('/payments/verify/', { 
                reference: transaction.reference,
                course_id: course.id 
              });
              alert("Payment Successful! Course unlocked.");
              setShowPayModal(false);
              fetchCourseData();
            } catch (err: any) {
              console.error("Verification failed", err);
              alert(err.response?.data?.error || "Payment verification failed.");
              setIsProcessing(false);
            }
          },
          onCancel: () => {
            setIsProcessing(false);
            alert("Payment window closed.");
          }
        });
      } else {
        alert("Failed to get access code.");
        setIsProcessing(false);
      }
    } catch (err: any) {
      alert(err.response?.data?.error || "Failed to initialize payment.");
      setIsProcessing(false);
    }
  };

  // --- SKELETON LOADING STATE ---
  if (loading) {
    return (
      <div className="max-w-5xl mx-auto pb-12 relative">
        <div className="mb-10 bg-gray-200 rounded-3xl relative overflow-hidden shadow-xl min-h-[300px] flex items-center animate-pulse">
          <div className="relative z-10 p-8 md:p-12 w-full md:w-2/3">
            <div className="w-32 h-8 bg-gray-300 rounded-full mb-6"></div>
            <div className="h-12 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-4/6 mb-6"></div>
            <div className="w-32 h-12 bg-gray-300 rounded-xl"></div>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex justify-between items-end mb-6 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-200 rounded-lg w-9 h-9"></div>
              <div>
                <div className="h-6 bg-gray-200 rounded w-48 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-32"></div>
              </div>
            </div>
            <div className="h-10 bg-gray-200 rounded w-32"></div>
          </div>
          
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <SkeletonModule key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!course) return <div className="p-8 text-center text-red-500 flex justify-center gap-2"><AlertCircle/> Course not found.</div>;

  // --- COMING SOON GUARD ---
  if (course.coming_soon) {
    return (
      <div className="max-w-3xl mx-auto pb-12">
        <div className="bg-brand-navy rounded-3xl overflow-hidden shadow-xl border border-brand-blue/30 relative min-h-[420px] flex items-center">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-brand-blue/25 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-[24rem] h-[24rem] bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          </div>
          <div className="relative z-10 p-8 md:p-12 text-center w-full">
            <div className="w-20 h-20 bg-cyan-400/20 border border-cyan-300/50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(34,211,238,0.5)]">
              <Clock size={36} className="text-cyan-300" />
            </div>
            <div className="inline-flex items-center gap-2 bg-brand-blue/20 border border-brand-blue/30 text-brand-pale px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4">
              <Flame size={12} className="text-orange-400" /> Under Development
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
              {course.title}
            </h1>
            <p className="text-brand-pale text-sm md:text-base max-w-lg mx-auto mb-8 leading-relaxed">
              {course.description || "This course is currently being built. We'll let you know the moment it goes live."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/app/courses"
                className="btn-primary py-3 px-6 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                Browse Available Courses <ArrowRight size={16} />
              </Link>
              <Link
                to="/app/dashboard"
                className="btn-secondary py-3 px-6 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                Back to Dashboard
              </Link>
            </div>
            <p className="text-brand-pale/60 text-xs mt-8">
              Want to be notified when this course launches? Reach us at{" "}
              <a href={`mailto:dataobitsinstitute@gmail.com?subject=Notify me: ${course.slug}`} className="text-cyan-300 hover:underline">
                dataobitsinstitute@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pb-12 relative">
      
      {showPayModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-[slideUp_0.3s_ease-out]">
            <button onClick={() => setShowPayModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500"><X size={20}/></button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy">Unlock Full Course</h3>
              <p className="text-sm text-brand-muted mt-1">Get unlimited access to all modules, assessments, and your capstone.</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl mb-6 flex justify-between items-center">
              <span className="text-sm font-bold text-brand-navy">Total Price</span>
              <span className="text-2xl font-black text-brand-blue">₦{Number(course.price || 0).toLocaleString()}</span>
            </div>

            <button 
              onClick={handlePayClick} 
              disabled={isProcessing} 
              className="w-full btn-primary py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
            >
              <CreditCard size={18}/> {isProcessing ? "Processing..." : "Pay with Paystack"}
            </button>
          </div>
        </div>
      )}

      <div className="mb-10 bg-brand-navy rounded-3xl relative overflow-hidden shadow-xl min-h-[300px] flex items-center">
        {course.image && (
          <div className="absolute inset-0 w-full h-full">
            <img src={course.image.startsWith('http') ? course.image : `http://127.0.0.1:8000${course.image}`} alt={course.title} className="absolute right-0 top-0 w-3/4 md:w-2/3 h-full object-cover" />
          </div>
        )}
        <div className={`absolute inset-0 z-0 ${course.image ? 'bg-gradient-to-r from-brand-navy via-brand-navy/90 to-transparent' : 'bg-brand-navy'}`}></div>
        <div className="relative z-10 p-8 md:p-12 w-full md:w-2/3">
          <Link to="/app/courses" className="text-brand-pale text-xs font-bold uppercase tracking-wider hover:text-white mb-6 inline-flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm transition-colors">
            <span>&larr;</span> Back to Catalogue
          </Link>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white leading-tight drop-shadow-lg">{course.title}</h1>
          <p className="text-brand-pale text-sm md:text-base max-w-lg leading-relaxed mb-6">{course.description}</p>
          
          <div className="flex items-center gap-3">
            <span className={`px-4 py-2 rounded-xl font-black text-lg shadow-lg border backdrop-blur-md ${
              course.price > 0 
                ? 'bg-green-500/20 text-green-300 border-green-400/30' 
                : 'bg-blue-500/20 text-blue-300 border-blue-400/30'
            }`}>
              {course.price > 0 ? `₦${Number(course.price).toLocaleString()}` : 'Free Course'}
            </span>
            {!isPaid && course.price > 0 && (
              <span className="text-xs font-bold text-brand-pale bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                Unlock full access
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mb-12">
        <div className="flex justify-between items-end mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-brand-blue rounded-lg"><BookOpen size={20}/></div>
            <div>
              <h2 className="text-2xl font-bold text-brand-navy leading-none">Course Curriculum</h2>
              <p className="text-xs text-brand-muted mt-1">First 3 lessons are free to try.</p>
            </div>
          </div>
          
          {!isPaid && (
             <button onClick={() => setShowPayModal(true)} className="btn-primary py-2 px-5 text-sm shadow-md flex items-center gap-2">
               <Lock size={16}/> Unlock Course
             </button>
          )}
        </div>
        
        <div className="space-y-4">
          {course.modules?.map((module: any, index: number) => {
            const isExpanded = expandedModule === module.id;
            
            const firstLessonUnlocked = module.lessons?.[0]?.is_unlocked || false;
            const isSequentialLocked = isPaid && !firstLessonUnlocked;
            const isModuleLocked = !isPaid && index > 0;

            return (
              <div key={module.id} className={`bg-white rounded-2xl border overflow-hidden shadow-sm ${isSequentialLocked || isModuleLocked ? 'border-gray-200 opacity-75' : 'border-gray-200'}`}>
                <button 
                  onClick={() => setExpandedModule(isExpanded ? null : module.id)} 
                  className={`w-full flex items-center justify-between p-5 text-left transition-colors ${isExpanded ? 'bg-blue-50/50 border-b border-gray-200' : 'bg-white hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                      isSequentialLocked || isModuleLocked ? 'bg-gray-100 text-gray-400' : 
                      isExpanded ? 'bg-brand-blue text-white shadow-md' : 'bg-gray-100 text-brand-navy'
                    }`}>
                      {isSequentialLocked || isModuleLocked ? <Lock size={16}/> : String(index + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h3 className={`font-bold text-lg leading-tight ${isSequentialLocked || isModuleLocked ? 'text-gray-500' : 'text-brand-navy'}`}>{module.title}</h3>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider bg-white px-2 py-0.5 rounded border border-gray-200">{module.lessons?.length || 0} Lessons</span>
                        {isSequentialLocked && <span className="text-[10px] text-orange-500 font-bold bg-orange-50 px-2 py-0.5 rounded border border-orange-100">Complete previous module to unlock</span>}
                        {isModuleLocked && <span className="text-[10px] text-brand-blue font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-100">Requires Payment</span>}
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={20} className={`transition-transform ${isExpanded ? 'rotate-90 text-brand-blue' : 'text-gray-400'}`} />
                </button>

                {isExpanded && (
                  <div className="divide-y divide-gray-100">
                    {module.lessons?.map((lesson: any) => {
                      const isCompleted = completedLessons.includes(lesson.id);
                      const isLessonUnlocked = lesson.is_unlocked;

                      return (
                        <div 
                          key={lesson.id} 
                          className={`flex items-center gap-4 p-4 pl-6 md:pl-8 transition-colors ${isLessonUnlocked ? 'hover:bg-gray-50 cursor-pointer group' : 'opacity-60 cursor-not-allowed bg-gray-50/50'}`}
                          onClick={() => {
                             if (isLessonUnlocked) navigate(`/app/lessons/${lesson.id}`);
                             else if (!isPaid) setShowPayModal(true); 
                             else alert("Complete previous module to unlock this lesson."); 
                          }}
                        >
                          <div className={`p-2 rounded-full flex-shrink-0 ${
                            isCompleted ? 'bg-brand-blue/10 text-brand-blue' : 
                            isLessonUnlocked ? 'bg-gray-100 text-brand-muted group-hover:bg-brand-blue group-hover:text-white' : 
                            'bg-gray-200 text-gray-400'
                          }`}>
                            {isCompleted ? <CheckCircle size={16} /> : isLessonUnlocked ? <PlayCircle size={16} /> : <Lock size={16} />}
                          </div>
                          <div className="flex-1">
                            <span className={`text-sm font-medium ${isLessonUnlocked ? 'text-brand-navy' : 'text-gray-500'}`}>{lesson.title}</span>
                            {!isLessonUnlocked && !isPaid && <span className="text-[10px] text-orange-500 font-bold ml-2 uppercase">Pay to unlock</span>}
                            {!isLessonUnlocked && isPaid && <span className="text-[10px] text-orange-500 font-bold ml-2 uppercase">Locked</span>}
                          </div>
                        </div>
                      );
                    })}

                    {module.assessments && module.assessments.length > 0 && module.assessments.map((assessment: any) => (
                      <div 
                        key={assessment.id}
                        className={`flex items-center gap-4 p-4 pl-6 md:pl-8 border-t border-gray-200 ${
                          assessment.is_unlocked 
                            ? 'bg-green-50/30 hover:bg-green-50 cursor-pointer' 
                            : 'bg-gray-50/50 opacity-75 cursor-not-allowed'
                        }`}
                        onClick={() => {
                          if (assessment.is_unlocked) {
                            navigate(`/app/assessments/${assessment.id}`);
                          } else if (!isPaid) {
                            setShowPayModal(true);
                          } else {
                            alert("Complete all lessons in this module to unlock the assessment.");
                          }
                        }}
                      >
                        <div className={`p-2 rounded-full flex-shrink-0 ${
                          assessment.is_unlocked ? 'bg-brand-blue text-white shadow-sm' : 'bg-gray-200 text-gray-400'
                        }`}>
                          {assessment.is_unlocked ? <ClipboardList size={16} /> : <Lock size={16} />}
                        </div>
                        <div className="flex-1">
                          <span className={`text-sm font-bold ${assessment.is_unlocked ? 'text-brand-navy' : 'text-gray-500'}`}>{assessment.title}</span>
                          <p className="text-[10px] text-brand-muted font-medium mt-0.5">
                            {assessment.is_unlocked ? "Ready to take" : "Complete all lessons to unlock"}
                          </p>
                        </div>
                        {assessment.is_unlocked ? (
                          <span className="text-[10px] font-bold bg-brand-blue text-white px-2 py-1 rounded-md uppercase tracking-wider shadow-sm">Start</span>
                        ) : (
                          <Lock size={16} className="text-gray-400" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* CAPSTONE SECTION */}
          {capstoneProject && isPaid && (
            <div 
              className={`bg-white rounded-2xl border overflow-hidden shadow-sm mt-6 transition-all ${
                isCapstoneUnlocked ? 'border-brand-blue border-2 shadow-lg' : 'border-gray-200 opacity-75'
              }`}
            >
              <div 
                className={`w-full flex items-center justify-between p-5 text-left ${
                  isCapstoneUnlocked ? 'bg-gradient-to-r from-brand-navy to-[#1a2e5e] cursor-pointer hover:shadow-xl' : 'bg-gray-50'
                }`}
                onClick={() => {
                  if (isCapstoneUnlocked) navigate(`/app/capstone/${capstoneProject.id}`);
                  else alert("Complete all lessons and pass all assessments to unlock your Capstone.");
                }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm ${
                    isCapstoneUnlocked ? 'bg-brand-blue text-white shadow-md' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {isCapstoneUnlocked ? <Trophy size={24} /> : <Lock size={20} />}
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg leading-tight ${isCapstoneUnlocked ? 'text-white' : 'text-gray-500'}`}>
                      {capstoneProject.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                        isCapstoneUnlocked ? 'bg-white/20 text-white border-white/30' : 'bg-white text-gray-500 border-gray-200'
                      }`}>
                        Final Capstone Project
                      </span>
                      {!isCapstoneUnlocked && (
                        <span className="text-[10px] text-orange-500 font-bold bg-orange-50 px-2 py-0.5 rounded border border-orange-100">
                          Complete all assessments to unlock
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                {isCapstoneUnlocked && (
                  <ChevronRight size={24} className="text-white" />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
