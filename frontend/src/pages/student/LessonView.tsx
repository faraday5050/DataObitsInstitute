import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { ArrowLeft, CheckCircle, FileText, PlayCircle, Terminal, Download, ShieldCheck, Target, ArrowRight } from "lucide-react";
import { marked } from "marked";
import markedKatex from "marked-katex-extension";
import LessonResourceList from "../../components/LessonResourceList";

marked.use(markedKatex({
  throwOnError: false,
  nonStandard: true,
}));

const renderContent = (content: string) => {
  if (!content) return "";
  
  const normalized = content
    .replace(/\\\\\[/g, "$$")
    .replace(/\\\\\]/g, "$$")
    .replace(/\\\\\(/g, "$")
    .replace(/\\\\\)/g, "$")
    .replace(/\\\[/g, "$$")
    .replace(/\\\]/g, "$$")
    .replace(/\\\(/g, "$")
    .replace(/\\\)/g, "$")
    .replace(/\$\s+/g, "$")
    .replace(/\s+\$/g, "$");

  return marked.parse(normalized) as string;
};

const getYouTubeEmbedUrl = (url: string) => {
  if (!url) return "";
  let videoId = "";
  
  if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1].split(/[?&]/)[0];
  } else if (url.includes("youtube.com/watch")) {
    try {
      const urlObj = new URL(url);
      videoId = urlObj.searchParams.get("v") || "";
    } catch (e) {
      videoId = url.split("watch?v=")[1]?.split("&")[0] || "";
    }
  } else if (url.includes("youtube.com/embed/")) {
    videoId = url.split("youtube.com/embed/")[1].split(/[?&]/)[0];
  }

  if (!videoId) return url;

  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&controls=1&modestbranding=1&rel=0&showinfo=0&fs=1&iv_load_policy=3`;
};

export default function LessonView() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState<any>(null);
  const [resources, setResources] = useState<any[]>([]);
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [prevLessonId, setPrevLessonId] = useState<number | null>(null);
  const [nextLessonId, setNextLessonId] = useState<number | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("lessonTheme") === "dark";
  });

  useEffect(() => {
    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === "dark" || detail === "light") setIsDark(detail === "dark");
    };
    window.addEventListener("lesson-theme-change", onThemeChange);
    return () => window.removeEventListener("lesson-theme-change", onThemeChange);
  }, []);

  /* ---- RESET SCROLL TO TOP EVERY TIME THE LESSON CHANGES ---- */
  useEffect(() => {
    // Reset the nearest scrollable ancestor (AppLayout's content container)
    const scrollContainer = document.querySelector("main > div.flex-1.overflow-y-auto");
    if (scrollContainer) {
      (scrollContainer as HTMLElement).scrollTop = 0;
    }
    // Also reset the window (defensive — some layouts scroll window)
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [lessonId]);

  useEffect(() => {
    api.get(`/lessons/${lessonId}/progress/`)
      .then(res => {
        setLesson(res.data);
        setCompleted(res.data.is_completed);
        /* Reset scroll again after the new lesson data arrives
           (browser scroll-anchoring can re-offset after content swap). */
        const scrollContainer = document.querySelector("main > div.flex-1.overflow-y-auto");
        if (scrollContainer) {
          (scrollContainer as HTMLElement).scrollTop = 0;
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        alert("Error loading lesson. Check console.");
      });

    api.get(`/lesson-resources/?lesson=${lessonId}`)
      .then(res => {
        const data = res.data.results ? res.data.results : res.data;
        setResources(data);
      })
      .catch(err => console.error("Failed to load resources", err));

    api.get('/courses/').then(res => {
      const courses = res.data.results ? res.data.results : res.data;
      let foundPrev = null;
      let foundNext = null;

      courses.forEach((course: any) => {
        course.modules?.forEach((mod: any) => {
          const lessons = mod.lessons || [];
          const currentIndex = lessons.findIndex((l: any) => l.id.toString() === lessonId);
          
          if (currentIndex !== -1) {
            if (currentIndex > 0) {
              foundPrev = lessons[currentIndex - 1].id;
            }
            if (currentIndex < lessons.length - 1) {
              foundNext = lessons[currentIndex + 1].id;
            }
          }
        });
      });

      setPrevLessonId(foundPrev);
      setNextLessonId(foundNext);
    }).catch(err => console.error("Failed to find adjacent lessons", err));

  }, [lessonId]);

  const handleComplete = async () => {
    setSaving(true);
    try {
      await api.post(`/complete-lesson/${lessonId}/`);
      setCompleted(true);
    } catch (err) {
      alert("Failed to complete lesson.");
    } finally {
      setSaving(false);
    }
  };

  if (!lesson) {
    return (
      <div className="max-w-4xl mx-auto pb-12 px-4 md:px-0">
        <div className="mb-6 md:mb-8 border-b border-gray-200 pb-4 md:pb-6 mt-4 md:mt-0 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-2/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
        <div className="space-y-8 md:space-y-10 mb-10 md:mb-12 animate-pulse">
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-11/12"></div>
            <div className="h-4 bg-gray-200 rounded w-4/5"></div>
          </div>
          <div>
            <div className="h-5 bg-gray-200 rounded w-32 mb-3"></div>
            <div className="aspect-video bg-gray-200 rounded-xl border-4 border-gray-100 shadow-sm"></div>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-6 flex justify-between items-center gap-4 mt-6 md:mt-8 animate-pulse">
          <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
          <div className="h-10 bg-gray-200 rounded-lg w-40"></div>
        </div>
      </div>
    );
  }

  const textClass = isDark ? "text-[#E2E8F0]" : "text-brand-text";
  const headingClass = isDark ? "text-white" : "text-brand-navy";
  const borderClass = isDark ? "border-[#1E3252]" : "border-brand-border";
  const cardClass = isDark ? "bg-[#14264F] border-[#1E3252]" : "bg-white border-brand-border";

  return (
    <div className={`max-w-4xl mx-auto pb-12 px-4 md:px-0 transition-colors duration-300 ${isDark ? "text-[#E2E8F0]" : ""}`}>
      
      {/* Page Header */}
      <div className={`mb-6 md:mb-8 border-b pb-4 md:pb-6 mt-4 md:mt-0 ${borderClass}`}>
        <h1 className={`text-2xl md:text-3xl font-bold mb-1 md:mb-2 ${headingClass}`}>{lesson.title}</h1>
      </div>

      {/* DYNAMIC BLOCK RENDERER */}
      <div className="space-y-8 md:space-y-10 mb-10 md:mb-12">
        {lesson.content_blocks?.length > 0 ? (
          lesson.content_blocks.map((block: any, index: number) => (
            <div key={index}>
              {block.type === 'text' && (
                <div className={`lesson-prose prose prose-sm md:prose-base max-w-none leading-relaxed overflow-visible break-words ${isDark ? "prose-invert text-[#E2E8F0]" : "text-brand-text"}`}>
                  <div dangerouslySetInnerHTML={{ __html: renderContent(block.content || "") }} />
                </div>
              )}
              {block.type === 'video' && block.url && (
                <div>
                  <div className={`flex items-center gap-2 mb-2 md:mb-3 font-bold ${isDark ? "text-[#60A5FA]" : "text-brand-blue"}`}>
                    <PlayCircle size={18} className="md:w-5 md:h-5" /> Video Session
                  </div>
                  <div className={`aspect-video bg-black rounded-lg md:rounded-xl overflow-hidden shadow-xl border-2 md:border-4 relative ${isDark ? "border-[#243B63] ring-1 ring-white/10" : "border-brand-navy"}`}>
                    <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 z-10"></div>
                    <iframe width="100%" height="100%" src={getYouTubeEmbedUrl(block.url)} title="Video Lesson" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="absolute inset-0 w-full h-full"></iframe>
                    <div className="absolute top-0 left-0 w-full h-16 bg-transparent z-20"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-16 bg-transparent z-20"></div>
                  </div>
                </div>
              )}
              {block.type === 'file' && block.url && (
                <div className={`card border p-3 md:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 md:gap-0 transition-colors shadow-sm rounded-xl ${isDark ? "bg-[#14264F] border-[#1E3252] hover:border-[#3B5B8C]" : "border-brand-border bg-white hover:border-brand-blue"}`}>
                  <div className="flex items-center gap-3 md:gap-4 w-full">
                    <div className={`p-2 md:p-3 rounded-lg flex-shrink-0 ${isDark ? "bg-[#1E3252] text-[#60A5FA]" : "bg-brand-pale text-brand-blue"}`}>
                      <FileText size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className={`font-bold text-sm truncate ${headingClass}`}>{block.title || "Download Resource"}</p>
                      <p className={`text-[10px] md:text-xs mt-0.5 ${isDark ? "text-[#94A3B8]" : "text-brand-muted"}`}>Click to download supporting material</p>
                    </div>
                  </div>
                  <a href={block.url} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto btn-secondary py-2 px-4 flex items-center justify-center gap-2 text-xs mt-2 sm:mt-0 shadow-sm">
                    <Download size={14} /> Download
                  </a>
                </div>
              )}
              {block.type === 'sql_lab' && (
                <div className={`shadow-lg rounded-xl overflow-hidden border ${isDark ? "border-[#243B63] ring-1 ring-white/10" : "border-gray-800"}`}>
                  <div className="bg-brand-deepNavy text-white p-3 md:p-4 flex justify-between items-center">
                    <span className="font-mono text-[10px] md:text-xs flex items-center gap-2"><Terminal size={14}/> Practice Environment</span>
                    <button className="btn-primary py-1 px-3 md:py-1.5 md:px-4 text-[10px] md:text-xs shadow-md">Run Query</button>
                  </div>
                  <textarea className="w-full h-40 md:h-48 bg-[#1e1e1e] text-green-400 font-mono text-xs md:text-sm p-4 md:p-5 focus:outline-none resize-none" defaultValue="SELECT * FROM transactions WHERE status = 'failed';" spellCheck={false} />
                </div>
              )}
            </div>
          ))
        ) : (
          <div className={`text-center p-8 border-dashed border-2 rounded-lg ${borderClass}`}>
            <FileText size={32} className={`mx-auto mb-2 ${isDark ? "text-[#64748B]" : "text-brand-muted"}`} />
            <p className={isDark ? "text-[#94A3B8]" : "text-brand-muted"}>No content has been added to this lesson yet.</p>
          </div>
        )}
      </div>

      <LessonResourceList resources={resources} />

      {/* Lesson Takeaway */}
      <div className={`bg-gradient-to-br from-brand-navy to-[#1a2e5e] rounded-xl md:rounded-2xl p-5 md:p-8 shadow-lg relative overflow-hidden mb-6 md:mb-8 ${isDark ? "ring-1 ring-white/15 border border-[#243B63]" : ""}`}>
        <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-10">
          <Target size={100} className="md:w-[150px] md:h-[150px]" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
          <div className="hidden md:flex p-4 bg-white/10 rounded-full border border-white/20 backdrop-blur-sm flex-shrink-0">
             <ShieldCheck size={32} className="text-cyan-400" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base md:text-lg mb-1 flex items-center gap-2">
              <ShieldCheck size={18} className="text-cyan-400 md:hidden" />
              Lesson Takeaway
            </h3>
            <p className="text-brand-pale text-xs md:text-sm leading-relaxed">
              You've successfully reviewed the core concepts of <strong className="text-white">{lesson.title}</strong>. Ensure you understand the practical applications demonstrated above before proceeding. Mastery of these fundamentals is critical for the upcoming assessments and real-world projects.
            </p>
          </div>
        </div>
      </div>

      {/* COMPLETE BUTTON & NAVIGATION */}
      <div className={`border-t pt-6 flex flex-col-reverse sm:flex-row justify-between items-center gap-4 mt-6 md:mt-8 ${borderClass}`}>
        
        <button 
          onClick={() => prevLessonId ? navigate(`/app/lessons/${prevLessonId}`) : navigate(-1)} 
          disabled={!prevLessonId}
          className={`w-full sm:w-auto btn-secondary text-sm py-2.5 ${!prevLessonId ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Previous Lesson
        </button>
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          {completed ? (
             <span className={`flex-1 sm:flex-none justify-center flex items-center gap-2 font-bold px-5 py-2.5 rounded-lg border shadow-sm ${isDark ? "text-green-300 bg-green-500/10 border-green-500/30" : "text-green-600 bg-green-50 border-green-200"}`}>
               <CheckCircle size={18}/> Lesson Completed
             </span>
          ) : (
             <button onClick={handleComplete} disabled={saving} className="flex-1 sm:flex-none btn-primary flex justify-center items-center gap-2 shadow-lg shadow-brand-blue/30 px-6 py-2.5">
               <CheckCircle size={18} /> {saving ? "Saving..." : "Mark as Complete"}
             </button>
          )}

          {nextLessonId && (
            <button 
              onClick={() => navigate(`/app/lessons/${nextLessonId}`)} 
              className="flex-1 sm:flex-none btn-secondary flex justify-center items-center gap-2 text-sm py-2.5"
            >
              Next Lesson <ArrowRight size={16} />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
