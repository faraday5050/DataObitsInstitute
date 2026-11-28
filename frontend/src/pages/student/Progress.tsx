import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { 
  BarChart2, BookOpen, CheckCircle, Award, AlertCircle, 
  TrendingUp, Target, Zap, ChevronRight, PlayCircle, 
  Lock, Star, Layers, ShieldCheck, Flame, ArrowRight
} from "lucide-react";

// --- SKELETON COMPONENTS ---
const SkeletonCourseProgressCard = () => (
  <div className="card p-0 overflow-hidden border border-gray-200 shadow-sm animate-pulse">
    <div className="flex flex-col xl:flex-row">
      
      {/* Left: Course Identity Skeleton */}
      <div className="xl:w-1/3 p-6 bg-gray-50/50 border-b xl:border-b-0 xl:border-r border-gray-200 flex items-center gap-5 relative overflow-hidden">
        <div className="w-20 h-20 rounded-full border-8 border-gray-200 flex-shrink-0"></div>
        <div className="relative z-10 w-full">
          <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
          <div className="h-4 bg-gray-200 rounded w-20"></div>
        </div>
      </div>

      {/* Right: Detailed Breakdown Skeleton */}
      <div className="xl:w-2/3 p-6 flex flex-col justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
          
          {/* Lesson Skeleton */}
          <div>
            <div className="flex justify-between items-end mb-3">
              <div>
                <div className="h-3 bg-gray-200 rounded w-16 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-8"></div>
            </div>
            <div className="w-full h-2.5 bg-gray-200 rounded-full"></div>
          </div>

          {/* Assessment Skeleton */}
          <div>
            <div className="flex justify-between items-end mb-3">
              <div>
                <div className="h-3 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-8"></div>
            </div>
            <div className="w-full h-2.5 bg-gray-200 rounded-full"></div>
          </div>
        </div>

        {/* Action Bar Skeleton */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-100">
          <div className="h-4 bg-gray-200 rounded w-48 w-full sm:w-auto"></div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="h-9 bg-gray-200 rounded-lg w-24"></div>
            <div className="h-9 bg-gray-200 rounded-lg w-28"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default function Progress() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.get('/student-progress/')
      .then(res => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, []);

  // --- SKELETON LOADING STATE ---
  if (loading) {
    return (
      <div className="fade-in max-w-[1500px] mx-auto pb-12">
        {/* HERO DASHBOARD SKELETON */}
        <div className="relative mb-8 md:mb-10 rounded-3xl overflow-hidden bg-gray-200 border border-gray-300 min-h-[280px] animate-pulse">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8 items-center p-5 md:p-8">
            
            {/* Left: Title & Stats Skeleton */}
            <div className="lg:col-span-1">
              <div className="h-6 bg-gray-300 rounded-full w-32 mb-4"></div>
              <div className="h-10 bg-gray-300 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-full mb-6"></div>
              
              <div className="flex flex-col gap-2">
                <div className="h-10 bg-gray-300 rounded-lg w-full"></div>
                <div className="h-10 bg-gray-300 rounded-lg w-full"></div>
              </div>
            </div>

            {/* Right: Chart & Milestones Skeleton */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              
              {/* Milestones Skeleton */}
              <div className="order-1 lg:order-2 lg:pl-4">
                <div className="h-5 bg-gray-300 rounded w-32 mb-4"></div>
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-6 h-6 rounded-full bg-gray-300 shrink-0"></div>
                      <div className="w-full">
                        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart Skeleton */}
              <div className="order-2 lg:order-1 flex flex-col items-center justify-center py-4 lg:py-0">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-[12px] border-gray-300 flex flex-col items-center justify-center">
                  <div className="h-8 bg-gray-300 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-24"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DETAILED COURSE BARS SKELETON */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4 animate-pulse">
            <div className="w-6 h-6 bg-gray-200 rounded"></div>
            <div className="h-8 bg-gray-200 rounded w-48"></div>
          </div>

          {[...Array(3)].map((_, i) => (
            <SkeletonCourseProgressCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) return <div className="p-8 text-center text-red-500 flex justify-center gap-2"><AlertCircle/> Failed to load progress data.</div>;

  // Aggregate Stats
  const totalLessonsCompleted = courses.reduce((acc, c) => acc + c.completed_lessons, 0);
  const totalLessons = courses.reduce((acc, c) => acc + c.total_lessons, 0);
  const totalAssessmentsPassed = courses.reduce((acc, c) => acc + c.passed_assessments, 0);
  const totalAssessments = courses.reduce((acc, c) => acc + c.total_assessments, 0);
  
  const overallGlobalProgress = totalLessons + totalAssessments > 0 
    ? Math.round(((totalLessonsCompleted + totalAssessmentsPassed) / (totalLessons + totalAssessments)) * 100) 
    : 0;

  return (
    <div className="fade-in max-w-[1500px] mx-auto pb-12">
      
      {/* HERO DASHBOARD */}
      <div className="relative mb-8 md:mb-10 rounded-3xl overflow-hidden bg-[#0a1128] border border-brand-blue/20 shadow-[0_0_60px_rgba(48,72,245,0.15)] p-5 md:p-8">
        <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-brand-blue/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-cyan-500/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>

        {/* MODIFIED: flex-col-reverse on mobile (Milestones Left, Chart Right), lg:flex-row on desktop */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8 items-center">
          
          {/* Left: Title & Global Stats */}
          <div className="lg:col-span-1">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-brand-pale px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 backdrop-blur-md">
              <ShieldCheck size={12} className="text-cyan-400"/> Academic Standing
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
              Performance <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-brand-blue">
                Overview
              </span>
            </h1>
            <p className="text-brand-pale text-xs leading-relaxed mb-4 hidden md:block">
              A comprehensive look at your academic trajectory. Every completed module brings you closer to industry certification.
            </p>
            
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-2 backdrop-blur-sm">
                <span className="text-[10px] text-brand-pale font-medium flex items-center gap-2"><BookOpen size={12} className="text-brand-blue"/> Lessons Done</span>
                <span className="text-xs font-bold text-white">{totalLessonsCompleted} / {totalLessons}</span>
              </div>
              <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-2 backdrop-blur-sm">
                <span className="text-[10px] text-brand-pale font-medium flex items-center gap-2"><Zap size={12} className="text-purple-400"/> Assessments</span>
                <span className="text-xs font-bold text-white">{totalAssessmentsPassed} / {totalAssessments}</span>
              </div>
            </div>
          </div>

          {/* Chart and Milestones Container: Mobile is reversed (Milestones on left, Chart on right) */}
          <div className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-2 gap-4">
            
            {/* Right: Milestones */}
            <div className="order-1 lg:order-2 lg:pl-4">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2 text-sm">
                <Target size={16} className="text-cyan-400"/> Next Milestones
              </h3>
              <div className="space-y-3 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                {courses.filter((c: any) => c.progress_percentage < 100).slice(0, 3).map((course: any) => (
                  <div key={course.id} className="relative pl-8">
                    <div className="absolute left-0 top-1 w-6 h-6 bg-brand-blue/20 border border-brand-blue/50 rounded-full flex items-center justify-center backdrop-blur-md">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    </div>
                    <p className="text-xs font-bold text-white leading-tight mb-0.5">{course.title}</p>
                    <p className="text-[10px] text-brand-pale mb-1">{course.total_lessons - course.completed_lessons} lessons remaining</p>
                    <Link to={`/app/courses/${course.slug}`} className="text-[10px] font-bold text-cyan-400 hover:text-white transition-colors flex items-center gap-1">
                      Continue <ArrowRight size={10}/>
                    </Link>
                  </div>
                ))}
                {courses.every((c: any) => c.progress_percentage === 100) && (
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-6 h-6 bg-green-500/20 border border-green-500/50 rounded-full flex items-center justify-center">
                      <CheckCircle size={12} className="text-green-400"/>
                    </div>
                    <p className="text-xs font-bold text-white leading-tight">All courses complete!</p>
                    <p className="text-[10px] text-brand-pale mt-1">You are ready for your capstones.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Left: Circular Progress */}
            <div className="order-2 lg:order-1 flex flex-col items-center justify-center py-4 lg:py-0">
              <div className="relative w-32 h-32 md:w-40 md:h-40">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="50%" cy="50%" r="42%" stroke="rgba(255,255,255,0.03)" strokeWidth="12" fill="none" />
                  <circle 
                    cx="50%" cy="50%" r="42%" 
                    stroke="url(#blueGradient)" 
                    strokeWidth="12" 
                    fill="none" 
                    strokeDasharray="691.1" 
                    strokeDashoffset={691.1 - (overallGlobalProgress / 100) * 691.1}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                    filter="url(#glow)"
                  />
                  <defs>
                    <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#3048F5" />
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="6" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl md:text-4xl font-black text-white drop-shadow-[0_0_20px_rgba(34,211,238,0.4)]">{overallGlobalProgress}%</span>
                  <span className="text-[8px] text-brand-pale uppercase tracking-widest font-bold mt-1">Overall Completion</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* DETAILED COURSE BARS */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Layers size={20} className="text-brand-blue" />
          <h2 className="text-2xl font-bold text-brand-navy">Pathway Analytics</h2>
        </div>

        {courses.map((course: any) => {
          const isComplete = course.progress_percentage === 100;
          const lessonPct = Math.round((course.completed_lessons / (course.total_lessons || 1)) * 100);
          const assessmentPct = Math.round((course.passed_assessments / (course.total_assessments || 1)) * 100);

          return (
            <div key={course.id} className="card p-0 overflow-hidden border border-brand-border shadow-sm hover:shadow-lg transition-all duration-300 group">
              
              <div className="flex flex-col xl:flex-row">
                
                {/* Left: Course Identity & Big Donut */}
                <div className="xl:w-1/3 p-6 bg-gray-50/50 border-b xl:border-b-0 xl:border-r border-brand-border flex items-center gap-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-bl-full"></div>
                  
                  {/* Custom Donut */}
                  <div className="relative w-20 h-20 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="50%" cy="50%" r="42%" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                      <circle 
                        cx="50%" cy="50%" r="42%" 
                        stroke={isComplete ? "#10b981" : "#3048F5"} 
                        strokeWidth="8" 
                        fill="none" 
                        strokeDasharray="201" 
                        strokeDashoffset={201 - (course.progress_percentage / 100) * 201}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={`text-sm font-black ${isComplete ? 'text-green-500' : 'text-brand-navy'}`}>
                        {course.progress_percentage}%
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-bold text-brand-navy text-lg leading-tight line-clamp-2 mb-1">{course.title}</h3>
                    {isComplete ? (
                      <span className="text-[10px] font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full uppercase tracking-wider">Completed</span>
                    ) : (
                      <span className="text-[10px] font-bold text-brand-blue bg-blue-100 px-2 py-0.5 rounded-full uppercase tracking-wider">In Progress</span>
                    )}
                  </div>
                </div>

                {/* Right: Detailed Breakdown */}
                <div className="xl:w-2/3 p-6 flex flex-col justify-center">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    
                    {/* Lesson Breakdown */}
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <div>
                          <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider flex items-center gap-1"><BookOpen size={12} className="text-brand-blue"/> Lessons</p>
                          <p className="text-sm font-bold text-brand-navy mt-0.5">{course.completed_lessons} of {course.total_lessons}</p>
                        </div>
                        <span className="text-xs font-bold text-brand-blue">{lessonPct}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden flex gap-0.5">
                        {[...Array(20)].map((_, i) => {
                          const isFilled = lessonPct >= ((i + 1) / 20) * 100;
                          return <div key={i} className={`flex-1 ${isFilled ? 'bg-brand-blue' : 'bg-transparent'}`}></div>;
                        })}
                      </div>
                    </div>

                    {/* Assessment Breakdown */}
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <div>
                          <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider flex items-center gap-1"><Zap size={12} className="text-purple-500"/> Assessments</p>
                          <p className="text-sm font-bold text-brand-navy mt-0.5">{course.passed_assessments} of {course.total_assessments}</p>
                        </div>
                        <span className="text-xs font-bold text-purple-600">{assessmentPct}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full transition-all duration-1000 ease-out" 
                          style={{ width: `${assessmentPct}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-brand-muted italic flex items-center gap-1.5 w-full sm:w-auto">
                      {course.is_capstone_unlocked ? (
                        <><Star size={14} className="text-yellow-500"/> Capstone unlocked. Ready to submit?</>
                      ) : (
                        <><Lock size={14} className="text-gray-400"/> Complete all modules to unlock capstone.</>
                      )}
                    </p>
                    
                    <div className="flex gap-2 w-full sm:w-auto">
                      <Link to={`/app/courses/${course.slug}`} className="flex-1 sm:flex-none btn-secondary py-2 px-5 text-xs font-bold whitespace-nowrap">
                        View Course
                      </Link>
                      {course.is_capstone_unlocked ? (
                        <Link to={`/app/capstone/${course.id}`} className="flex-1 sm:flex-none btn-primary py-2 px-5 text-xs font-bold whitespace-nowrap bg-green-500 hover:bg-green-600 shadow-green-500/30 flex items-center gap-1.5">
                          <Award size={14}/> Start Capstone
                        </Link>
                      ) : (
                        <button className="flex-1 sm:flex-none bg-gray-50 border border-gray-200 text-gray-400 rounded-lg py-2 px-5 text-xs font-bold whitespace-nowrap flex items-center justify-center gap-1.5 cursor-not-allowed" disabled>
                          <Lock size={14}/> Locked
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {courses.length === 0 && (
          <div className="card text-center p-12 border-dashed border-2">
            <BarChart2 size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-brand-navy mb-1">No progress data yet</h3>
            <p className="text-sm text-brand-muted mb-6">You need to enroll in a course to start tracking your progress.</p>
            <Link to="/app/courses" className="btn-primary">Explore Catalogue</Link>
          </div>
        )}
      </div>
    </div>
  );
}