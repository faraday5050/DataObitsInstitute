import { useEffect, useState } from "react";
import api from "../../lib/api";
import { 
  FileText, Download, CheckCircle, Clock, 
  MessageSquare, X, Save, Loader2, ChevronDown, BookOpen 
} from "lucide-react";

const getFileExt = (url: string) => {
  if (!url) return "";
  const clean = url.split("?")[0];
  const parts = clean.split(".");
  return parts.length > 1 ? "." + parts[parts.length - 1].toLowerCase() : "";
};

export default function AdminSubmissions() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Grading Modal State
  const [activeSub, setActiveSub] = useState<any>(null);
  const [score, setScore] = useState<number | "">("");
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchData = () => {
    Promise.all([
      api.get('/assignment-submissions/'),
      api.get('/courses/')
    ]).then(([subRes, courseRes]) => {
      const subData = subRes.data.results ? subRes.data.results : subRes.data;
      const courseData = courseRes.data.results ? courseRes.data.results : courseRes.data;
      
      setSubmissions(subData);
      setCourses(courseData);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const forceDownload = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      window.open(url, '_blank');
    }
  };

  const openGradingModal = (sub: any) => {
    setActiveSub(sub);
    setScore(sub.score || "");
    setFeedback(sub.feedback || "");
  };

  const handleSaveGrade = async () => {
    if (score === "") return alert("Please enter a score.");
    setSaving(true);
    try {
      await api.patch(`/assignment-submissions/${activeSub.id}/grade/`, {
        score: Number(score),
        feedback: feedback,
      });
      alert("Grade saved successfully!");
      setActiveSub(null);
      fetchData();
    } catch (err) {
      alert("Failed to save grade.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse">Loading submissions...</div>;

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Assessment Submissions</h2>
        <p className="text-brand-muted">Review practical assignments, download files, and enter grades.</p>
      </div>

      <div className="space-y-6">
        {courses.map((course: any) => {
          // Filter submissions that belong to this course
          const courseSubmissions = submissions.filter((s: any) => {
            // We need to find the assessment in the course modules
            return course.modules?.some((m: any) => 
              m.assessments?.some((a: any) => a.id === s.assessment)
            );
          });

          if (courseSubmissions.length === 0) return null;

          return (
            <details key={course.id} className="group border border-brand-border bg-white rounded-xl shadow-sm overflow-hidden" open>
              <summary className="cursor-pointer p-5 font-bold text-lg text-brand-navy bg-gray-50 hover:bg-gray-100 flex justify-between items-center list-none border-b border-brand-border">
                <span className="flex items-center gap-2">
                  <BookOpen size={20} className="text-brand-blue" /> {course.title}
                </span>
                <div className="flex items-center gap-3">
                  <span className="bg-brand-blue text-white text-xs px-2 py-1 rounded-full">{courseSubmissions.length} Pending</span>
                  <ChevronDown className="group-open:rotate-180 transition-transform" size={20}/>
                </div>
              </summary>
              
              <div className="p-0 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="p-4 font-semibold text-brand-navy">Student</th>
                      <th className="p-4 font-semibold text-brand-navy">Assessment</th>
                      <th className="p-4 font-semibold text-brand-navy">Submitted</th>
                      <th className="p-4 font-semibold text-brand-navy">Status</th>
                      <th className="p-4 font-semibold text-brand-navy text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {courseSubmissions.map((sub: any) => (
                      <tr key={sub.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-bold text-brand-navy">{sub.student_name}</td>
                        <td className="p-4 text-brand-text">{sub.assessment_title}</td>
                        <td className="p-4 text-brand-muted text-xs">{new Date(sub.submitted_at).toLocaleString()}</td>
                        <td className="p-4">
                          {sub.status === 'graded' ? (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-1 rounded w-fit">
                              <CheckCircle size={12}/> Graded ({sub.score}/100)
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-orange-700 bg-orange-100 px-2 py-1 rounded w-fit">
                              <Clock size={12}/> Pending
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => forceDownload(sub.file_url, `${sub.student_name}_${sub.assessment_title}${getFileExt(sub.file_url)}`)}
                              className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1"
                            >
                              <Download size={14}/> File
                            </button>
                            <button
                              onClick={() => openGradingModal(sub)}
                              className="btn-primary py-1.5 px-3 text-xs flex items-center gap-1"
                            >
                              <MessageSquare size={14}/> Grade
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          );
        })}
        {submissions.length === 0 && (
          <div className="card text-center p-12 border-dashed border-2 text-brand-muted">
            No assessment submissions yet.
          </div>
        )}
      </div>

      {/* GRADING MODAL */}
      {activeSub && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button onClick={() => setActiveSub(null)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500">
              <X size={20}/>
            </button>
            
            <h3 className="text-xl font-bold text-brand-navy mb-2">Grade Submission</h3>
            <p className="text-sm text-brand-muted mb-6">
              Student: <strong className="text-brand-navy">{activeSub.student_name}</strong><br/>
              Assessment: <strong className="text-brand-navy">{activeSub.assessment_title}</strong>
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Score (out of 100)</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={score} 
                  onChange={e => setScore(Number(e.target.value))}
                  min="0" max="100"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Instructor Feedback</label>
                <textarea 
                  className="input-field" 
                  rows={4} 
                  placeholder="Explain what the student did well and what they missed..."
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                />
              </div>
              
              <button 
                onClick={handleSaveGrade} 
                disabled={saving}
                className="btn-primary w-full py-3 flex justify-center items-center gap-2"
              >
                {saving ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>}
                {saving ? "Saving..." : "Save Grade & Notify Student"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
