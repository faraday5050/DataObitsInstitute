import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/api";
import { 
  ArrowLeft, BookOpen, CheckCircle, XCircle, 
  Award, FileText, ChevronDown, Clock, ShieldCheck
} from "lucide-react";

export default function AdminStudentCourseProgress() {
  const { studentId, courseId } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/admin/students/${studentId}/course/${courseId}/progress/`)      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [studentId, courseId]);

  if (loading) return <div className="p-8 text-center animate-pulse">Loading progress data...</div>;
  if (!data) return <div className="p-8 text-center text-red-500">Failed to load data.</div>;

  return (
    <div className="max-w-5xl mx-auto pb-12 fade-in">
      <Link to={`/app/faraday-secure-domain/students/${studentId}`} className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
        <ArrowLeft size={16} /> Back to Student Profile
      </Link>

      {/* Header */}
      <div className="card bg-brand-navy text-white mb-8 border-none flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <p className="text-brand-pale text-xs uppercase tracking-widest font-bold mb-1">Course Progress Report</p>
          <h1 className="text-2xl md:text-3xl font-bold">{data.course_title}</h1>
          <p className="text-brand-pale mt-2 flex items-center gap-2">
            <ShieldCheck size={16} className="text-cyan-400"/> Student: {data.student_name}
          </p>
        </div>
      </div>

      {/* Modules Breakdown */}
      <div className="space-y-6 mb-8">
        {data.modules.map((module: any, idx: number) => {
          const isModuleComplete = module.total_lessons > 0 && module.completed_lessons === module.total_lessons && module.assessments.every((a: any) => a.is_passed);
          
          return (
            <details key={module.id} className="group border border-brand-border bg-white rounded-xl shadow-sm overflow-hidden" open={idx === 0}>
              <summary className="cursor-pointer p-5 font-bold text-lg text-brand-navy bg-gray-50 hover:bg-gray-100 flex justify-between items-center list-none border-b border-brand-border">
                <span className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isModuleComplete ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-brand-blue'}`}>
                    {isModuleComplete ? <CheckCircle size={20}/> : <BookOpen size={20}/>}
                  </div>
                  {module.title}
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-brand-muted bg-white px-2 py-1 rounded border">
                    {module.completed_lessons} / {module.total_lessons} Lessons
                  </span>
                  <ChevronDown className="group-open:rotate-180 transition-transform" size={20}/>
                </div>
              </summary>
              
              <div className="p-5 space-y-6">
                {/* Lessons */}
                <div>
                  <h4 className="text-xs font-bold text-brand-muted uppercase mb-3 flex items-center gap-2"><FileText size={14}/> Lessons</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {module.lessons.map((lesson: any) => (
                      <div key={lesson.id} className={`p-3 rounded-lg border flex items-center gap-3 ${lesson.is_completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        {lesson.is_completed ? <CheckCircle size={16} className="text-green-600 flex-shrink-0"/> : <XCircle size={16} className="text-gray-400 flex-shrink-0"/>}
                        <span className={`text-sm ${lesson.is_completed ? 'text-green-800 font-medium' : 'text-gray-600'}`}>{lesson.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Assessments */}
                {module.assessments.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-brand-muted uppercase mb-3 flex items-center gap-2"><Clock size={14}/> Assessments</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {module.assessments.map((assessment: any) => (
                        <div key={assessment.id} className={`p-3 rounded-lg border flex flex-col gap-1 ${assessment.is_passed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                          <div className="flex items-center gap-2">
                             {assessment.is_passed ? <CheckCircle size={16} className="text-green-600"/> : <XCircle size={16} className="text-gray-400"/>}
                             <span className={`text-sm font-medium ${assessment.is_passed ? 'text-green-800' : 'text-gray-600'}`}>{assessment.title}</span>
                          </div>
                          <span className="text-xs text-brand-muted ml-6">
                            Status: {assessment.is_passed ? 'Passed' : 'Not Passed'} {assessment.score !== null && `(${assessment.score}%)`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </div>

      {/* Capstone & Certificate */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2"><Award size={18}/> Capstone Project</h3>
          {data.capstone ? (
            <div>
              <p className="font-medium text-brand-navy">{data.capstone.title}</p>
              <div className={`mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${
                data.capstone.status === 'graded' ? 'bg-green-100 text-green-700' : 
                data.capstone.status === 'pending' ? 'bg-orange-100 text-orange-700' : 
                'bg-gray-100 text-gray-600'
              }`}>
                {data.capstone.status === 'graded' ? <CheckCircle size={14}/> : <Clock size={14}/>}
                {data.capstone.status.toUpperCase()}
              </div>
              {data.capstone.score !== null && (
                <p className="text-sm text-brand-muted mt-2">Score: <strong className="text-brand-navy">{data.capstone.score}/100</strong></p>
              )}
            </div>
          ) : (
            <p className="text-sm text-brand-muted">No capstone project assigned to this course.</p>
          )}
        </div>

        <div className="card">
          <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2"><Award size={18}/> Certificate</h3>
          {data.certificate ? (
            <div>
              <p className="font-medium text-green-600 flex items-center gap-2"><CheckCircle size={16}/> Certificate Issued</p>
              <p className="text-sm text-brand-muted mt-1">ID: {data.certificate.id}</p>
              <p className="text-sm text-brand-muted">Issued on: {new Date(data.certificate.issued_at).toLocaleDateString()}</p>
            </div>
          ) : (
            <p className="text-sm text-brand-muted">Not yet issued (requires 100% completion).</p>
          )}
        </div>
      </div>
    </div>
  );
}