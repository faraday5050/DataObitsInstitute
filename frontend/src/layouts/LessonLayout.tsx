import { useEffect, useState } from "react";
import { Outlet, Link, useParams, useNavigate } from "react-router-dom";
import api from "../lib/api";
import { ArrowLeft, FileText, PlayCircle, ChevronRight, CheckCircle, Menu, BookOpen, Lock, X, ClipboardList, Trophy, Sun, Moon } from "lucide-react";

const getInitialTheme = (): "light" | "dark" => {
  if (typeof window === "undefined") return "light";
  return (localStorage.getItem("lessonTheme") as "light" | "dark") || "light";
};

export default function LessonLayout() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<any>(null);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [completedAssessments, setCompletedAssessments] = useState<number[]>([]);
  const [isPaid, setIsPaid] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 768);
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme());
  const [capstoneProject, setCapstoneProject] = useState<any>(null);
  const [isCapstoneUnlocked, setIsCapstoneUnlocked] = useState(false);

  useEffect(() => {
    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === "dark" || detail === "light") setTheme(detail);
    };
    window.addEventListener("lesson-theme-change", onThemeChange);
    return () => window.removeEventListener("lesson-theme-change", onThemeChange);
  }, []);

  /* Listen for lessons completed inside LessonView → tick appears immediately */
  useEffect(() => {
    const onDone = (e: Event) => {
      const id = (e as CustomEvent).detail.lessonId;
      setCompletedLessons(prev => prev.includes(id) ? prev : [...prev, id]);
    };
    window.addEventListener("lesson-completed", onDone);
    return () => window.removeEventListener("lesson-completed", onDone);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("lessonTheme", next);
    window.dispatchEvent(new CustomEvent("lesson-theme-change", { detail: next }));
  };

  useEffect(() => {
      useEffect(() => {
    Promise.all([
      api.get(`/lessons/${lessonId}/context/`),
      api.get('/completed-lessons/'),
      api.get('/enrollments/'),
      api.get('/projects/'),
      api.get('/student-progress/'),
      api.get('/passed-assessments/')
    ]).then(([contextRes, progressRes, enrollRes, projRes, progRes, assessRes]) => {
      const foundCourse = contextRes.data.course;
      setCourse(foundCourse);
      setCompletedLessons(progressRes.data);
      setCompletedAssessments(assessRes.data.passed_assessment_ids || []);

      // Pass prev/next to LessonView
      window.dispatchEvent(new CustomEvent("lesson-nav", {
        detail: {
          prev: contextRes.data.prev_lesson_id,
          next: contextRes.data.next_lesson_id,
        }
      }));

      if (foundCourse) {
        const enrollments = enrollRes.data.results ? enrollRes.data.results : enrollRes.data;
        const currentEnrollment = enrollments.find((e: any) => e.course_title === foundCourse.title);
        if (currentEnrollment) setIsPaid(currentEnrollment.is_paid);

        const projects = projRes.data.results ? projRes.data.results : projRes.data;
        const myProject = projects.find((p: any) => p.course === foundCourse.id);
        if (myProject) setCapstoneProject(myProject);

        const progressList = progRes.data.results ? progRes.data.results : progRes.data;
        const courseProgress = progressList.find((p: any) => p.id === foundCourse.id);
        if (courseProgress) setIsCapstoneUnlocked(courseProgress.is_capstone_unlocked);
      }

      setLoading(false);
    }).catch(err => {
      console.error("LessonLayout fetch error:", err);
      setLoading(false);
    });
  }, [lessonId]);
    
  useEffect(() => {
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  }, [lessonId]);

  if (loading) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading syllabus...</div>;
  if (!course) return <div className="p-8 text-center text-red-500">Course not found.</div>;

  const isDark = theme === "dark";

  return (
    <div className={`flex h-screen overflow-hidden relative transition-colors duration-300 ${isDark ? "bg-[#0B1B33]" : "bg-white"}`}>

      <style>{`
        .lesson-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: ${isDark ? "#2C4A78 transparent" : "#CBD5E1 transparent"};
        }
        .lesson-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .lesson-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .lesson-scrollbar::-webkit-scrollbar-thumb {
          background-color: ${isDark ? "#2C4A78" : "#CBD5E1"};
          border-radius: 8px;
          border: 2px solid transparent;
          background-clip: padding-box;
        }
        .lesson-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: ${isDark ? "#3B5B8C" : "#94A3B8"};
        }
        .lesson-scrollbar::-webkit-scrollbar-corner {
          background: transparent;
        }
      `}</style>

      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity" onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-80 border-r flex flex-col h-full shadow-2xl transition-all duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isDark ? "bg-[#0A1729] border-[#1A2E4F]" : "bg-brand-navy border-brand-navy"}
        ${isSidebarOpen ? 'translate-x-0 md:w-80 md:opacity-100' : '-translate-x-full md:w-0 md:opacity-0 md:overflow-hidden md:border-none'}
      `}>

        <div className={`p-5 border-b sticky top-0 z-10 flex-shrink-0 w-80 ${isDark ? "border-white/10 bg-[#0F2038]" : "border-white/10 bg-brand-deepNavy"}`}>
          <div className="flex justify-between items-start mb-3">
            <Link to={`/app/courses/${course.slug}`} className="text-brand-pale text-[11px] font-bold uppercase tracking-wider hover:text-white flex items-center gap-2 transition-colors">
              <ArrowLeft size={14} /> Back to Course
            </Link>
            <button className="md:hidden text-brand-pale hover:text-white p-1" onClick={() => setIsSidebarOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <h2 className="font-bold text-white text-lg leading-tight flex items-center gap-2 pr-4">
            <BookOpen size={18} className="text-brand-blue flex-shrink-0" /> {course.title}
          </h2>
        </div>

        <div className="p-4 space-y-6 overflow-y-auto lesson-scrollbar flex-1 w-80">
          {course.modules?.map((module: any, moduleIndex: number) => (
            <div key={module.id}>
              <h3 className="text-[10px] font-bold text-brand-pale/60 uppercase tracking-widest mb-3 pl-2">
                Module {moduleIndex + 1}: {module.title}
              </h3>
              <div className="space-y-1">

                {module.lessons?.map((lesson: any) => {
                  const isActive = lesson.id.toString() === lessonId;
                  const isCompleted = completedLessons.includes(lesson.id);
                  const isLessonUnlocked = lesson.is_unlocked;

                  return (
                    <Link
                      key={lesson.id}
                      to={isLessonUnlocked ? `/app/lessons/${lesson.id}` : "#"}
                      onClick={(e) => {
                        if (!isLessonUnlocked) {
                          e.preventDefault();
                          if (!isPaid) alert("Payment required to access this lesson.");
                          else alert("Complete the previous module to unlock this lesson.");
                        }
                      }}
                      className={`flex items-center gap-3 py-2.5 px-3 rounded-lg text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-brand-blue text-white shadow-md'
                          : isLessonUnlocked
                            ? 'text-brand-pale hover:bg-white/10 hover:text-white cursor-pointer'
                            : 'text-gray-500 cursor-not-allowed opacity-60'
                      }`}
                    >
                      <div className="flex-shrink-0">
                        {isCompleted ? (
                          <CheckCircle size={16} className={isActive ? "text-white" : "text-green-400"} />
                        ) : isLessonUnlocked ? (
                          isActive ? <PlayCircle size={16} className="text-white" /> : <FileText size={16} className="text-brand-pale/50" />
                        ) : (
                          <Lock size={16} className="text-gray-500" />
                        )}
                      </div>
                      <span className={`flex-1 truncate ${!isLessonUnlocked && 'line-through decoration-gray-500'}`}>
                        {lesson.title}
                      </span>
                      {isActive && <ChevronRight size={14} className="text-white/70" />}
                    </Link>
                  );
                })}

                {module.assessments && module.assessments.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-white/10 space-y-1">
                    {module.assessments.map((assessment: any) => (
                      <Link
                        key={assessment.id}
                        to={assessment.is_unlocked ? `/app/assessments/${assessment.id}` : "#"}
                        onClick={(e) => {
                          if (!assessment.is_unlocked) {
                            e.preventDefault();
                            if (!isPaid) alert("Payment required to access this assessment.");
                            else alert("Complete all lessons in this module to unlock the assessment.");
                          }
                        }}
                        className={`flex items-center gap-3 py-2.5 px-3 rounded-lg text-xs font-medium transition-all ${
                          !assessment.is_unlocked
                            ? 'text-gray-500 cursor-not-allowed opacity-60'
                            : completedAssessments.includes(assessment.id)
                              ? 'bg-green-500/10 text-green-300 hover:bg-green-500/20 cursor-pointer'
                              : 'text-brand-pale hover:bg-white/10 hover:text-white cursor-pointer'
                        }`}
                      >
                        <div className="flex-shrink-0">
                          {completedAssessments.includes(assessment.id) ? (
                            <CheckCircle size={16} className="text-green-400" />
                          ) : assessment.is_unlocked ? (
                            <ClipboardList size={16} className="text-brand-blue" />
                          ) : (
                            <Lock size={16} className="text-gray-500" />
                          )}
                        </div>
                        <span className="flex-1 truncate">{assessment.title}</span>
                        {completedAssessments.includes(assessment.id) && (
                          <span className="text-[9px] font-bold uppercase text-green-400">Passed</span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {capstoneProject && isPaid && (
            <div className="mt-6 border-t border-white/10 pt-6">
              <h3 className="text-[10px] font-bold text-brand-pale/60 uppercase tracking-widest mb-3 pl-2">
                Final Milestone
              </h3>
              <Link
                to={isCapstoneUnlocked ? `/app/capstone/${capstoneProject.id}` : "#"}
                onClick={(e) => {
                  if (!isCapstoneUnlocked) {
                    e.preventDefault();
                    alert("Complete all lessons and assessments to unlock your Capstone Project.");
                  }
                }}
                className={`flex items-center gap-3 py-3 px-3 rounded-lg text-xs font-bold transition-all ${
                  isCapstoneUnlocked
                    ? 'bg-gradient-to-r from-brand-blue to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02]'
                    : 'bg-white/5 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isCapstoneUnlocked ? <Trophy size={18} className="text-yellow-300" /> : <Lock size={16} />}
                <span className="flex-1 truncate">{capstoneProject.title}</span>
                {isCapstoneUnlocked && <ChevronRight size={14} className="text-white/70" />}
              </Link>
            </div>
          )}
        </div>
      </aside>

      <main className={`flex-1 flex flex-col h-full overflow-hidden w-full transition-all duration-300 ${isDark ? "bg-[#0B1B33]" : "bg-gray-50"}`}>
        <header className={`h-16 border-b flex items-center justify-between px-4 md:px-6 z-30 sticky top-0 flex-shrink-0 backdrop-blur-md ${isDark ? "bg-[#0F2038]/90 border-[#1A2E4F]" : "bg-white/80 border-gray-200"}`}>
          <div className="flex items-center gap-3 md:gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={`p-2 -ml-2 rounded-lg transition-colors ${isDark ? "hover:bg-white/10 text-white" : "hover:bg-gray-100 text-brand-navy"}`}>
              <Menu size={24} />
            </button>
            <div className={`h-4 w-px ${isDark ? "bg-white/20" : "bg-gray-300"}`}></div>
            <h1 className={`text-sm md:text-base font-bold tracking-wide uppercase truncate max-w-[150px] md:max-w-none ${isDark ? "text-white" : "text-brand-navy"}`}>
              Learning Workspace
            </h1>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <button
              onClick={toggleTheme}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className={`flex items-center gap-1.5 text-[10px] md:text-xs font-bold px-3 py-1.5 rounded-md whitespace-nowrap transition-colors ${
                isDark
                  ? "bg-white/10 text-white hover:bg-white/20"
                  : "bg-gray-100 text-brand-navy hover:bg-gray-200"
              }`}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
              {isDark ? "Light" : "Dark"}
            </button>

            <Link to="/app/dashboard" className={`text-[10px] md:text-xs font-bold transition-colors px-3 py-1.5 rounded-md whitespace-nowrap ${isDark ? "bg-white/10 text-brand-pale hover:bg-white/20 hover:text-white" : "text-gray-500 hover:text-brand-navy bg-gray-100 hover:bg-gray-200"}`}>
              Exit Lesson
            </Link>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto lesson-scrollbar">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
