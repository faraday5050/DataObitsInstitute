import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { 
  BookOpen, AlertCircle, ArrowRight, 
  CheckCircle, Trophy, Flame, ChevronRight, 
  BarChart2, ListVideo, Hourglass 
} from "lucide-react";

// --- SKELETON COMPONENTS ---
const SkeletonSpotlightCard = () => (
  <div className="lg:col-span-2 card p-0 overflow-hidden flex flex-col md:flex-row shadow-lg border border-gray-200 animate-pulse min-h-[320px]">
    <div className="w-full md:w-1/2 bg-gray-200 h-64 md:h-auto"></div>
    <div className="p-6 md:w-1/2 flex flex-col justify-center bg-white">
      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6 mb-6"></div>
      
      <div className="flex items-center gap-4 mb-6 bg-gray-50 p-3 rounded-xl border border-gray-100 w-fit">
        <div className="h-4 bg-gray-200 rounded w-20"></div>
        <div className="w-px h-4 bg-gray-200"></div>
        <div className="h-4 bg-gray-200 rounded w-24"></div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between mb-1.5">
          <div className="h-2 bg-gray-200 rounded w-16"></div>
          <div className="h-2 bg-gray-200 rounded w-8"></div>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full"></div>
      </div>

      <div className="h-10 bg-gray-200 rounded-lg w-full"></div>
    </div>
  </div>
);

const SkeletonSideCourse = () => (
  <div className="card p-4 border border-gray-200 shadow-sm flex gap-4 animate-pulse">
    <div className="w-20 h-20 rounded-lg bg-gray-200 flex-shrink-0"></div>
    <div className="flex-1 min-w-0 flex flex-col justify-center">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-2 bg-gray-200 rounded w-1/2 mb-3"></div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-gray-200 rounded-full"></div>
        <div className="h-2 bg-gray-200 rounded w-6"></div>
      </div>
    </div>
  </div>
);

export default function Classroom() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get('/enrollments/'), // Fetch enrollments first
      api.get('/courses/'),
      api.get('/student-progress/')
    ]).then(([enrollRes, coursesRes, progressRes]) => {
      const enrollments = enrollRes.data.results ? enrollRes.data.results : enrollRes.data;
      const coursesData = coursesRes.data.results ? coursesRes.data.results : coursesRes.data;
      const progressData = progressRes.data;

      // Extract enrolled course IDs from the nested data
      const enrolledCourseIds = enrollments.map((e: any) => e.course_id);

      // Filter the full course list to only include enrolled courses
      const enrolledCourses = coursesData.filter((c: any) => enrolledCourseIds.includes(c.id));

      const mergedCourses = enrolledCourses.map((course: any) => {
        const actualTotalModules = Array.isArray(course.modules) ? course.modules.length : 0;
        
        let actualTotalLessons = 0;
        if (Array.isArray(course.modules)) {
          course.modules.forEach((m: any) => {
            if (Array.isArray(m.lessons)) {
              actualTotalLessons += m.lessons.length;
            }
          });
        }

        const prog = progressData.find((p: any) => p.id === course.id);

        return {
          ...course,
          total_modules: actualTotalModules,
          total_lessons: actualTotalLessons,
          progress: prog ? prog.progress_percentage : 0,
          completed_lessons: prog ? prog.completed_lessons : 0,
        };
      });

      mergedCourses.sort((a: any, b: any) => b.id - a.id);

      setCourses(mergedCourses);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setError(true);
      setLoading(false);
    });
  }, []);

  // --- SKELETON LOADING STATE ---
  if (loading) {
    return (
      <div className="fade-in max-w-[1400px] mx-auto pb-12">
        {/* 1. HERO SKELETON */}
        <div className="relative mb-10 rounded-3xl overflow-hidden bg-gray-200 border border-gray-300 min-h-[220px] flex flex-col md:flex-row animate-pulse">
          <div className="relative z-20 p-8 md:p-10 md:w-3/5 flex flex-col justify-center">
            <div className="h-6 bg-gray-300 rounded-full w-32 mb-4"></div>
            <div className="h-10 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>

        {/* 2. MAIN CONTENT SKELETON */}
        <div className="space-y-10">
          <div>
            <div className="flex justify-between items-end mb-6">
              <div>
                <div className="h-8 bg-gray-200 rounded w-64 mb-2 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
              </div>
              <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Spotlight Card Skeleton */}
              <SkeletonSpotlightCard />

              {/* Side Courses Skeleton */}
              <div className="lg:col-span-1 flex flex-col gap-4">
                {[...Array(3)].map((_, i) => (
                  <SkeletonSideCourse key={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) return <div className="p-8 text-center text-red-500 flex justify-center gap-2"><AlertCircle/> Failed to load classes.</div>;

  const spotlightCourse = courses.length > 0 ? courses[0] : null;
  const otherCourses = courses.length > 1 ? courses.slice(1) : [];

  return (
    <div className="fade-in max-w-[1400px] mx-auto pb-12">
      
      {/* 1. HERO SECTION */}
      <div className="relative mb-10 rounded-3xl overflow-hidden bg-brand-navy border border-brand-blue/30 shadow-[0_0_40px_rgba(48,72,245,0.15)] flex flex-col md:flex-row min-h-[220px]">
        <div className="relative z-20 p-8 md:p-10 md:w-3/5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 bg-brand-blue/20 border border-brand-blue/30 text-brand-pale px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3 w-fit">
            <Flame size={14} className="text-orange-400"/> My Classroom
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                Welcome back to <br/> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-brand-blue">
                  Your Workspace
                </span>
              </h1>
            </div>
            
            <div className="flex gap-6 text-white mt-2 lg:mt-0">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-white/10 rounded-lg border border-white/5"><BookOpen size={18}/></div>
                <div>
                  <p className="text-[9px] text-brand-pale uppercase tracking-widest font-bold mb-0.5">Courses</p>
                  <p className="text-sm md:text-base font-bold">{courses.length} Active</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-white/10 rounded-lg border border-white/5"><BarChart2 size={18}/></div>
                <div>
                  <p className="text-[9px] text-brand-pale uppercase tracking-widest font-bold mb-0.5">Lessons</p>
                  <p className="text-sm md:text-base font-bold">
                    {courses.reduce((acc, c) => acc + c.completed_lessons, 0)} Done
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-brand-pale text-xs md:text-sm leading-relaxed max-w-lg mt-4 hidden lg:block">
            Step back into your learning environment. Your courses, datasets, and progress are waiting for you. Let's turn data into decisions today.
          </p>
        </div>

        <div className="relative md:absolute md:right-0 md:top-0 md:h-full md:w-1/2 z-10 hidden md:block overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
            alt="Woman analyzing data on laptop" 
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/70 to-transparent"></div>
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="card text-center p-12 border-dashed border-2">
          <div className="w-16 h-16 bg-brand-pale rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen size={32} className="text-brand-blue" />
          </div>
          <h3 className="text-xl font-bold text-brand-navy mb-2">No Active Classes</h3>
          <p className="text-brand-muted mb-6">You haven't enrolled in any courses yet.</p>
          <Link to="/app/courses" className="btn-primary">Browse Course Catalogue</Link>
        </div>
      ) : (
        <div className="space-y-10">
          
          <div>
            <div className="flex justify-between items-end mb-6">
              <div>
                <h3 className="text-2xl font-bold text-brand-navy">Your Learning Dashboard</h3>
                <p className="text-sm text-brand-muted mt-1">Resume your active pathways or explore new modules.</p>
              </div>
              <Link to="/app/courses" className="text-sm font-bold text-brand-blue hover:underline flex items-center gap-1">
                Course Catalogue <ChevronRight size={16}/>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {spotlightCourse && (
                <div className="lg:col-span-2 card p-0 overflow-hidden flex flex-col md:flex-row shadow-lg border border-brand-border group relative">
                  <div className="w-full md:w-1/2 h-64 md:h-auto bg-gray-100 relative overflow-hidden">
                    {spotlightCourse.image ? (
                      <img 
                        src={spotlightCourse.image.startsWith('http') ? spotlightCourse.image : `http://127.0.0.1:8000${spotlightCourse.image}`} 
                        alt={spotlightCourse.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300"><BookOpen size={64}/></div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-widest bg-brand-blue px-2 py-1 rounded w-fit mb-2">Focus Area</p>
                      <h4 className="font-bold text-lg leading-tight">{spotlightCourse.title}</h4>
                    </div>
                  </div>

                  <div className="p-6 md:w-1/2 flex flex-col justify-center bg-white relative">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-brand-pale/50 rounded-bl-full -z-0"></div>
                    
                    <div className="relative z-10">
                      <p className="text-sm text-brand-muted mb-6 line-clamp-4 leading-relaxed">{spotlightCourse.description}</p>
                      
                      <div className="flex items-center gap-4 mb-6 text-xs font-bold text-brand-navy bg-gray-50 p-3 rounded-xl border border-gray-100 w-fit">
                        <span className="flex items-center gap-1.5"><BookOpen size={14} className="text-brand-blue"/> {spotlightCourse.total_modules} Modules</span>
                        <div className="w-px h-4 bg-gray-300"></div>
                        
                        <span className="flex items-center gap-1.5"><ListVideo size={14} className="text-brand-blue"/> {spotlightCourse.completed_lessons} / {spotlightCourse.total_lessons} Lessons</span>
                      </div>

                      <div className="mb-6">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-1.5">
                          <span className="text-brand-muted">Completion</span>
                          <span className="text-brand-blue">{spotlightCourse.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-brand-blue rounded-full transition-all duration-1000 ease-out" 
                            style={{ width: `${spotlightCourse.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <Link 
                        to={`/app/courses/${spotlightCourse.slug}`} 
                        className="btn-primary w-full py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all"
                      >
                        Resume Learning <ArrowRight size={16}/>
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              <div className="lg:col-span-1 flex flex-col gap-4">
                {otherCourses.map((course: any) => (
                  <Link to={`/app/courses/${course.slug}`} key={course.id} className="card p-4 border border-brand-border shadow-sm hover:border-brand-blue hover:shadow-md transition-all group flex gap-4">
                    <div className="w-20 h-20 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden relative">
                      {course.image ? (
                        <img 
                          src={course.image.startsWith('http') ? course.image : `http://127.0.0.1:8000${course.image}`} 
                          alt={course.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300"><BookOpen size={24}/></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <h4 className="font-bold text-brand-navy text-sm group-hover:text-brand-blue transition-colors line-clamp-1 mb-1">{course.title}</h4>
                      
                      <p className="text-[10px] text-brand-muted mb-2">
                        {course.completed_lessons} of {course.total_lessons} lessons
                      </p>
                      
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-blue rounded-full" style={{ width: `${course.progress}%` }}></div>
                        </div>
                        <span className="text-[10px] font-bold text-brand-blue">{course.progress}%</span>
                      </div>
                    </div>
                  </Link>
                ))}
                
                {otherCourses.length === 0 && (
                  <div className="card border border-dashed border-2 border-brand-border flex flex-col items-center justify-center p-6 text-center h-full bg-gray-50/50 hover:bg-gray-50 transition-colors">
                    <Trophy className="text-gray-300 mb-2" size={32} />
                    <p className="text-sm font-bold text-brand-navy mb-1">Want to learn more?</p>
                    <p className="text-xs text-brand-muted mb-4">Expand your skills with a new pathway.</p>
                    <Link to="/app/courses" className="btn-secondary text-xs py-1.5 px-4 rounded-lg">Explore Catalogue</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}