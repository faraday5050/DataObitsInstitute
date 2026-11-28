import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { ClipboardList, BookOpen, ChevronRight, AlertCircle, CheckCircle, XCircle, Lock, FileUp, ChevronDown } from "lucide-react";

// --- SKELETON COMPONENTS ---
const SkeletonAssessmentCard = () => (
  <div className="card flex flex-col p-4 border-gray-200 animate-pulse">
    <div className="flex items-start gap-3 mb-4">
      <div className="p-2 rounded-lg bg-gray-200 w-9 h-9"></div>
      <div className="w-full">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>
    <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-200">
      <div className="h-3 bg-gray-200 rounded w-12"></div>
      <div className="h-6 bg-gray-200 rounded w-16"></div>
    </div>
  </div>
);

export default function Assessments() {
  const [courses, setCourses] = useState<any[]>([]);
  const [completedAssessments, setCompletedAssessments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get('/enrollments/'), 
      api.get('/courses/'),
      api.get('/dashboard/') 
    ])
      .then(([enrollRes, coursesRes, dashboardRes]) => {
        const enrollments = enrollRes.data.results ? enrollRes.data.results : enrollRes.data;
        const enrolledCourseIds = enrollments.map((e: any) => e.course_id);

        const cData = coursesRes.data.results ? coursesRes.data.results : coursesRes.data;
        
        const enrolledCourses = cData.filter((c: any) => enrolledCourseIds.includes(c.id));

        setCourses(enrolledCourses);
        setCompletedAssessments(dashboardRes.data.completed_assessments || []);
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
      <div className="max-w-4xl mx-auto pb-12">
        {/* HEADER SKELETON */}
        <div className="mb-8 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-96"></div>
        </div>

        {/* COURSE LIST SKELETON */}
        <div className="space-y-8">
          {[...Array(2)].map((_, courseIdx) => (
            <div key={courseIdx} className="animate-pulse">
              {/* Course Title Skeleton */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                <div className="w-5 h-5 bg-gray-200 rounded"></div>
                <div className="h-6 bg-gray-200 rounded w-64"></div>
              </div>

              {/* Module Box Skeleton */}
              <div className="space-y-4">
                {[...Array(2)].map((_, moduleIdx) => (
                  <div key={moduleIdx} className="border border-gray-200 bg-white rounded-xl shadow-sm overflow-hidden">
                    {/* Module Header */}
                    <div className="p-4 bg-gray-50 flex justify-between items-center border-b border-gray-200">
                      <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                      <div className="w-4 h-4 bg-gray-200 rounded"></div>
                    </div>
                    {/* Assessment Cards Grid */}
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <SkeletonAssessmentCard />
                      <SkeletonAssessmentCard />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) return <div className="p-8 text-center text-red-500 flex justify-center gap-2"><AlertCircle/> Failed to load assessments.</div>;

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-brand-navy mb-2">My Assessments</h2>
        <p className="text-brand-muted">Test your knowledge and prove your skills.</p>
      </div>

      <div className="space-y-8">
        {courses.map((course: any) => {
          const modulesWithAssessments = course.modules?.filter(
            (m: any) => m.assessments && m.assessments.length > 0
          );

          if (!modulesWithAssessments || modulesWithAssessments.length === 0) return null;

          return (
            <div key={course.id}>
              <h3 className="text-xl font-bold text-brand-navy mb-4 flex items-center gap-2 border-b border-brand-border pb-3">
                <BookOpen size={20} className="text-brand-blue" />
                {course.title}
              </h3>
              
              <div className="space-y-4">
                {modulesWithAssessments.map((module: any) => (
                  <details key={module.id} className="group border border-brand-border bg-white rounded-xl shadow-sm overflow-hidden" open>
                    <summary className="cursor-pointer p-4 font-bold text-brand-navy bg-gray-50 hover:bg-gray-100 flex justify-between items-center list-none">
                      <span>Module: {module.title}</span>
                      <ChevronDown className="group-open:rotate-180 transition-transform" size={18}/>
                    </summary>
                    
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-brand-border">
                      {module.assessments.map((assessment: any) => {
                        const isUnlocked = assessment.is_unlocked;
                        const completedData = completedAssessments.find((a: any) => a.id === assessment.id);
                        const hasAttempted = !!completedData;
                        const isPassed = completedData?.passed || false;
                        const isPractical = assessment.assessment_type === 'practical';

                        if (!isUnlocked && !hasAttempted) {
                          return (
                            <div key={assessment.id} className="card flex flex-col border-gray-200 bg-gray-50/50 opacity-75 p-4">
                              <div className="flex items-start gap-3 mb-4">
                                <div className="p-2 rounded-lg bg-gray-200 text-gray-400"><Lock size={20} /></div>
                                <div>
                                  <h4 className="font-bold text-gray-500 text-sm">{assessment.title}</h4>
                                  <p className="text-xs font-bold text-orange-500 mt-1">Locked</p>
                                </div>
                              </div>
                              <p className="text-xs text-gray-400 mt-auto pt-3 border-t">Complete lessons to unlock</p>
                            </div>
                          );
                        }

                        return (
                          <div key={assessment.id} className={`card flex flex-col p-4 transition-colors ${
                            hasAttempted 
                              ? (isPassed ? 'border-green-200 bg-green-50/30' : 'border-red-200 bg-red-50/30') 
                              : 'hover:border-brand-blue'
                          }`}>
                            <div className="flex items-start gap-3 mb-4">
                              <div className={`p-2 rounded-lg ${
                                hasAttempted 
                                  ? (isPassed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600') 
                                  : isPractical ? 'bg-orange-100 text-orange-600' : 'bg-brand-pale text-brand-blue'
                              }`}>
                                {hasAttempted ? (
                                  isPassed ? <CheckCircle size={20} /> : <XCircle size={20} />
                                ) : isPractical ? (
                                  <FileUp size={20} />
                                ) : (
                                  <ClipboardList size={20} />
                                )}
                              </div>
                              <div>
                                <h4 className="font-bold text-brand-navy text-sm">{assessment.title}</h4>
                                {hasAttempted && !isPractical && (
                                  <p className={`text-xs font-bold mt-1 ${isPassed ? 'text-green-600' : 'text-red-500'}`}>
                                    Best Score: {completedData.score}%
                                  </p>
                                )}
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between mt-auto pt-3 border-t border-brand-border">
                              <span className="text-[10px] font-bold text-brand-muted uppercase">
                                {isPractical ? "Upload" : `${assessment.questions?.length || 0} Qs`}
                              </span>
                              
                              <Link 
                                to={`/app/assessments/${assessment.id}`} 
                                className={`py-1.5 px-3 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors ${
                                  hasAttempted 
                                    ? (isPassed ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200') 
                                    : 'btn-primary'
                                }`}
                              >
                                {hasAttempted ? "View Result" : isPractical ? "Upload" : "Start"} <ChevronRight size={12} />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}