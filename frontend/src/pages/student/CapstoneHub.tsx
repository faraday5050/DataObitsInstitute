import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { Award, ChevronRight, BookOpen, Lock, CheckCircle, AlertCircle } from "lucide-react";

// --- SKELETON COMPONENT ---
const SkeletonCapstoneCard = () => (
  <div className="card flex flex-col items-start p-6 border-gray-200 bg-gray-50/50 animate-pulse">
    {/* Icon Skeleton */}
    <div className="w-12 h-12 bg-gray-200 rounded-xl mb-4"></div>
    
    {/* Title Skeleton */}
    <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-3"></div>
    
    {/* Description Skeleton */}
    <div className="space-y-2 mb-6 w-full flex-1">
      <div className="h-3 bg-gray-200 rounded w-full"></div>
      <div className="h-3 bg-gray-200 rounded w-5/6"></div>
      <div className="h-3 bg-gray-200 rounded w-4/6"></div>
    </div>
    
    {/* Footer Status Bar Skeleton */}
    <div className="w-full pt-4 border-t border-gray-200 mt-auto flex flex-col gap-2">
      <div className="flex justify-between items-center w-full">
        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
      </div>
    </div>
  </div>
);

export default function CapstoneHub() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/enrollments/'),
      api.get('/courses/'),
      api.get('/projects/'),
      api.get('/student-progress/'),
      api.get('/capstones/') 
    ]).then(([enrollRes, cRes, pRes, progRes, subRes]) => {
      const enrollments = enrollRes.data.results ? enrollRes.data.results : enrollRes.data;
      const enrolledCourseIds = enrollments.map((e: any) => e.course_id);

      const cData = cRes.data.results ? cRes.data.results : cRes.data;
      const pData = pRes.data.results ? pRes.data.results : pRes.data;
      const progData = progRes.data.results ? progRes.data.results : progRes.data;
      const subData = subRes.data.results ? subRes.data.results : subRes.data;

      // Filter courses: Must be enrolled AND have a capstone project
      const mergedCourses = cData
        .filter((c: any) => 
          enrolledCourseIds.includes(c.id) && 
          pData.some((p: any) => p.course === c.id)
        )
        .map((c: any) => {
          const progress = progData.find((p: any) => p.id === c.id);
          const project = pData.find((p: any) => p.course === c.id);
          const submission = subData.find((s: any) => s.project === project?.id);
          
          return {
            ...c,
            project_id: project?.id,
            is_unlocked: progress ? progress.is_capstone_unlocked : false,
            progress_pct: progress ? progress.progress_percentage : 0,
            submission: submission
          };
        });

      setCourses(mergedCourses);
      setLoading(false);
    });
  }, []);

  // --- SKELETON LOADING STATE ---
  if (loading) {
    return (
      <div className="max-w-5xl mx-auto">
        {/* Header Skeleton */}
        <div className="mb-8 animate-pulse">
          <div className="h-8 bg-gray-200 rounded-md w-64 mb-3"></div>
          <div className="h-4 bg-gray-200 rounded-md w-96"></div>
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <SkeletonCapstoneCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-brand-navy mb-2 flex items-center gap-2">
          <Award size={32} className="text-brand-blue" /> Capstone Hub
        </h2>
        <p className="text-brand-muted">Complete all lessons and assessments to unlock your capstone projects.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course: any) => (
          <Link 
            key={course.id} 
            to={course.is_unlocked ? `/app/capstone/${course.project_id}` : "#"}
            onClick={(e) => {
              if (!course.is_unlocked) {
                e.preventDefault();
                alert("You must complete all lessons and assessments for this course to unlock the capstone.");
              }
            }}
            className={`card group flex flex-col items-start p-6 transition-all duration-300 border shadow-sm ${
              course.is_unlocked 
                ? 'border-brand-border hover:-translate-y-1 hover:shadow-lg cursor-pointer' 
                : 'border-gray-200 bg-gray-50/50 opacity-80 cursor-not-allowed'
            }`}
          >
            <div className={`p-3 rounded-xl mb-4 transition-transform ${
              course.is_unlocked 
                ? 'bg-brand-pale text-brand-blue group-hover:scale-110' 
                : 'bg-gray-200 text-gray-400'
            }`}>
              {course.is_unlocked ? <BookOpen size={24} /> : <Lock size={24} />}
            </div>
            <h3 className={`text-xl font-bold mb-2 line-clamp-2 ${
              course.is_unlocked ? 'text-brand-navy group-hover:text-brand-blue' : 'text-gray-500'
            }`}>
              {course.title}
            </h3>
            <p className="text-sm text-brand-muted mb-6 flex-1 line-clamp-3">
              {course.description}
            </p>
            
            {/* Status Bar */}
            <div className="w-full pt-4 border-t border-gray-100 mt-auto text-sm font-bold flex flex-col gap-2">
              {course.is_unlocked ? (
                <>
                  <div className="flex items-center justify-between w-full">
                    <span className="flex items-center gap-1 text-green-600">
                      <CheckCircle size={14} /> Unlocked
                    </span>
                    <span className="text-brand-blue flex items-center">
                      View Project <ChevronRight size={16} className="ml-1"/>
                    </span>
                  </div>
                  
                  {/* Show grading & certificate requirements */}
                  {course.submission && course.submission.status === 'graded' ? (
                    <div className="mt-2 pt-2 border-t border-gray-200 text-xs w-full text-left">
                      <p className="text-brand-navy mb-1">Score: <span className="font-black text-brand-blue">{course.submission.score}/100</span></p>
                      
                      {course.submission.score < 70 ? (
                        <p className="text-red-500 font-normal flex items-start gap-1">
                          <AlertCircle size={12} className="mt-0.5 shrink-0" /> 
                          Need 70+ to pass the capstone.
                        </p>
                      ) : course.progress_pct < 85 ? (
                        <p className="text-orange-500 font-normal flex items-start gap-1">
                          <AlertCircle size={12} className="mt-0.5 shrink-0" /> 
                          Need 85% course progress for certificate (Current: {course.progress_pct}%).
                        </p>
                      ) : (
                        <p className="text-green-600 font-normal flex items-center gap-1">
                          <CheckCircle size={12} /> Requirements met! Certificate ready.
                        </p>
                      )}
                    </div>
                  ) : course.submission ? (
                    <p className="mt-2 text-xs text-orange-500 font-normal text-left w-full">
                      Submitted. Awaiting grading.
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-brand-muted font-normal text-left w-full">
                      Not submitted yet.
                    </p>
                  )}
                </>
              ) : (
                <>
                  <span className="text-gray-400 w-full flex justify-between">
                    <span>Progress: {course.progress_pct}%</span>
                    <span className="flex items-center gap-1"><Lock size={14} /> Locked</span>
                  </span>
                  {course.progress_pct >= 85 && (
                    <p className="text-[10px] text-orange-500 font-normal text-left mt-1">
                      You are close! Finish all assessments to unlock.
                    </p>
                  )}
                </>
              )}
            </div>
          </Link>
        ))}
        {courses.length === 0 && (
          <div className="col-span-3 text-center p-12 border-dashed border-2 rounded-xl text-brand-muted">
            You are not enrolled in any courses with capstone projects.
          </div>
        )}
      </div>
    </div>
  );
}