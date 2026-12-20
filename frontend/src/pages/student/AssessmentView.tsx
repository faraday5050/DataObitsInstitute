import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../../lib/api";
import { 
  CheckCircle, AlertCircle, ArrowLeft, Lock, 
  Upload, FileText, Loader2, Download, Users 
} from "lucide-react";

const getFileExt = (url: string) => {
  if (!url) return "";
  const clean = url.split("?")[0];
  const parts = clean.split(".");
  return parts.length > 1 ? "." + parts[parts.length - 1].toLowerCase() : "";
};

export default function AssessmentView() {
  const { assessmentId } = useParams(); 
  const navigate = useNavigate();
  
  const [assessment, setAssessment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const [userRole, setUserRole] = useState<string>("student");
  
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [result, setResult] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const [isRetaking, setIsRetaking] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submission, setSubmission] = useState<any>(null);
  
  // State for Admin viewing all submissions
  const [allSubmissions, setAllSubmissions] = useState<any[]>([]);

    useEffect(() => {
    setLoading(true);
    
    api.get(`/assessments/${assessmentId}/`)
      .then(res => {
        setAssessment(res.data);
        
        if (res.data.is_unlocked === false) {
          setIsLocked(true);
        }
        
        if (res.data.assessment_type === 'practical') {
           // Fetch submissions SPECIFICALLY for this assessment
           api.get(`/assignment-submissions/?assessment=${assessmentId}`)
             .then(subRes => {
               const data = subRes.data.results ? subRes.data.results : subRes.data;
               // Double check that the submission actually belongs to this assessment
               const validSubmission = data.find((sub: any) => sub.assessment === parseInt(assessmentId || "0"));
               
               if (validSubmission) setSubmission(validSubmission);
               else setSubmission(null);
             }).catch(console.error);
        } else {
           // Fetch attempts for quiz
           api.get(`/user-attempts/${assessmentId}/`).then(attemptRes => {
              if (attemptRes.data && attemptRes.data.length > 0) {
                  setResult(attemptRes.data[0]);
              }
           }).catch(() => {}); 
        }
        
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching assessment:", err);
        setLoading(false);
      });
  }, [assessmentId]);

  // Force download for any file type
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
      console.error("Download failed:", error);
      window.open(url, '_blank');
    }
  };

  const handleSubmitQuiz = async () => {
    if (!assessment) return;
    if (Object.keys(answers).length < assessment.questions.length) {
      if (!window.confirm("You haven't answered all questions. Submit anyway?")) return;
    }
    setSubmitting(true);
    try {
      const res = await api.post(`/submit-assessment/${assessment.id}/`, { answers });
      setResult(res.data);
      setIsRetaking(false);
    } catch (err) {
      alert("Error submitting assessment.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetake = () => {
    setResult(null);
    setAnswers({});
    setIsRetaking(true);
  };

  const handleUploadSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Please select a file.");
    
    setUploading(true);
    const formData = new FormData();
    formData.append("assessment", assessmentId!);
    formData.append("file", file);

    try {
      const res = await api.post('/assignment-submissions/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSubmission(res.data);
      alert("Assignment submitted successfully! Waiting for instructor review.");
    } catch (err) {
      console.error(err);
      alert("Failed to upload. Check console.");
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse">Loading assessment...</div>;
  
  if (!assessment) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20">
        <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Assessment not found.</h2>
        <Link to="/app/assessments" className="btn-primary mt-4">Back to Assessments</Link>
      </div>
    );
  }

  if (isLocked) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20">
        <Lock size={48} className="mx-auto text-orange-400 mb-4" />
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Assessment Locked</h2>
        <p className="text-brand-muted mb-6">You must complete all required lessons to unlock this.</p>
        <Link to="/app/assessments" className="btn-primary">Back to Assessments</Link>
      </div>
    );
  }

  // ==========================================
  // ADMIN VIEW FOR PRACTICALS
  // ==========================================
  if (assessment.assessment_type === 'practical' && userRole === 'admin') {
    return (
      <div className="max-w-4xl mx-auto pb-12">
        <Link to="/app/assessments" className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
          <ArrowLeft size={16} /> Back to Assessments
        </Link>
        
        <div className="card border-t-4 border-t-brand-blue">
          <div className="flex justify-between items-start mb-6 border-b border-brand-border pb-4">
             <div>
               <h1 className="text-2xl font-bold text-brand-navy mb-1">{assessment.title}</h1>
               <p className="text-sm text-brand-muted">Manage Student Submissions</p>
             </div>
             <span className="bg-brand-blue text-white text-xs font-bold px-3 py-1 rounded-full">Instructor View</span>
          </div>
          
          {allSubmissions.length === 0 ? (
             <p className="text-center text-brand-muted py-10">No students have submitted this assignment yet.</p>
          ) : (
            <div className="space-y-4">
              {allSubmissions.map(sub => (
                <div key={sub.id} className="p-4 bg-gray-50 border border-brand-border rounded-lg flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-brand-navy flex items-center gap-2">
                      <Users size={16} className="text-brand-blue"/> {sub.student_name}
                    </h3>
                    <p className="text-xs text-brand-muted mt-1">Submitted: {new Date(sub.submitted_at).toLocaleString()}</p>
                    <div className="mt-2">
                      {sub.status === 'graded' ? (
                        <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded uppercase">Graded ({sub.score}/100)</span>
                      ) : (
                        <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded uppercase">Pending Review</span>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => forceDownload(sub.file_url, `${sub.student_name}_${assessment.title}${getFileExt(sub.file_url)}`)}
                    className="btn-secondary py-2 px-4 text-xs flex items-center gap-2"
                  >
                    <Download size={14} /> Download Submission
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==========================================
  // STUDENT VIEW FOR PRACTICALS
  // ==========================================
  if (assessment.assessment_type === 'practical') {
    return (
      <div className="max-w-3xl mx-auto pb-12">
        <Link to="/app/assessments" className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
          <ArrowLeft size={16} /> Back to Assessments
        </Link>

        <div className="card mb-8 border-t-4 border-t-orange-500">
          <h1 className="text-2xl font-bold text-brand-navy mb-2">{assessment.title}</h1>
          <p className="text-brand-muted mb-6 pb-6 border-b border-brand-border whitespace-pre-wrap">
            {assessment.instructions || "Please complete the task and upload your file below."}
          </p>

          {assessment.attachment && (
            <div className="mb-6 p-4 bg-gray-50 border border-brand-border rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="text-brand-blue" size={20} />
                <div>
                  <p className="font-bold text-sm text-brand-navy">Download Starter File</p>
                  <p className="text-xs text-brand-muted">Download this, complete the task, and upload below.</p>
                </div>
              </div>
              <button 
                onClick={() => forceDownload(assessment.attachment, "starter-file")}
                className="btn-secondary py-1.5 px-4 text-xs flex items-center gap-2"
              >
                <Download size={14} /> Download
              </button>
            </div>
          )}

          {submission ? (
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl text-center">
              <CheckCircle size={40} className="mx-auto text-brand-blue mb-3" />
              <h3 className="font-bold text-brand-navy text-lg">Assignment Submitted!</h3>
              <p className="text-sm text-brand-muted mt-1 mb-4">Your file is currently awaiting instructor review.</p>
              
              <div className="bg-white p-3 rounded-lg border border-gray-200 inline-flex items-center gap-3 mb-6">
                <FileText className="text-brand-blue" size={20} />
                {/* Force Download Button for Student */}
                <button 
                  onClick={() => forceDownload(submission.file_url, `my-submission${getFileExt(submission.file_url)}`)}
                  className="text-sm font-medium hover:underline text-brand-blue flex items-center gap-1"
                >
                  <Download size={14} /> Download Submitted File
                </button>
              </div>

              {submission.status === 'graded' ? (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-left">
                  <h4 className="font-bold text-green-800 mb-1">Instructor Feedback</h4>
                  <p className="text-sm text-green-900 mb-2">{submission.feedback || "No written feedback provided."}</p>
                  <p className="font-black text-green-700">Score: {submission.score} / 100</p>
                </div>
              ) : (
                <p className="text-sm font-bold text-orange-500">Status: Pending Review</p>
              )}
            </div>
          ) : (
            <form onSubmit={handleUploadSubmission} className="space-y-6">
              <div className="border-2 border-dashed border-brand-border rounded-xl p-10 text-center hover:bg-gray-50 transition-colors">
                <Upload size={40} className="mx-auto text-brand-blue mb-4" />
                <p className="text-sm font-bold text-brand-navy mb-2">Select your assignment file</p>
                <p className="text-xs text-brand-muted mb-4">Upload your document, spreadsheet, code file, image, or presentation.</p>
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx,.txt,.xls,.xlsx,.csv,.sql,.py,.ipynb,.pbix,.png,.jpg,.jpeg,.ppt,.pptx"
                  className="block w-full max-w-xs mx-auto text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-pale file:text-brand-blue hover:file:bg-blue-100"
                  onChange={e => setFile(e.target.files ? e.target.files[0] : null)}
                  required
                />
              </div>
              <button type="submit" disabled={!file || uploading} className="btn-primary w-full py-3 flex justify-center items-center gap-2">
                {uploading ? <Loader2 className="animate-spin" size={18}/> : <Upload size={18}/>}
                {uploading ? "Uploading..." : "Submit Assignment"}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ==========================================
  // QUIZ VIEW
  // ==========================================
  return (
    <div className="max-w-3xl mx-auto pb-12">
      <Link to="/app/assessments" className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
        <ArrowLeft size={16} /> Back to Assessments
      </Link>

      {result && !isRetaking ? (
        <div className="card text-center py-16">
          {result.passed ? (
             <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600"><CheckCircle size={48}/></div>
          ) : (
             <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600"><AlertCircle size={48}/></div>
          )}
          <h2 className="text-3xl font-bold text-brand-navy mb-2">Assessment Completed!</h2>
          <p className="text-xl text-brand-muted mb-8">You scored <strong className="text-brand-navy">{result.score}%</strong></p>
          <p className="text-sm font-bold mb-8">Required to pass: {result.passing_score}%</p>
          
          <div className="flex justify-center gap-4">
            <button onClick={() => navigate('/app/assessments')} className="btn-secondary">Return to Assessments</button>
            {!result.passed && <button onClick={handleRetake} className="btn-primary">Try Again</button>}
          </div>
        </div>
      ) : (
        <div className="card">
          <h1 className="text-2xl font-bold text-brand-navy mb-2">{assessment.title}</h1>
          <p className="text-brand-muted mb-8 border-b border-brand-border pb-6">
             Answer all questions below. You need {assessment.passing_score}% to pass.
          </p>

          <div className="space-y-8">
            {assessment.questions?.map((q: any, i: number) => (
              <div key={q.id}>
                <h3 className="font-bold text-brand-navy mb-3">{i + 1}. {q.prompt}</h3>
                <div className="space-y-2">
                  {q.options?.map((opt: string) => (
                    <label key={opt} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${answers[q.id] === opt ? 'border-brand-blue bg-brand-pale' : 'border-brand-border hover:bg-gray-50'}`}>
                      <input 
                        type="radio" 
                        name={`q_${q.id}`} 
                        value={opt}
                        checked={answers[q.id] === opt}
                        onChange={(e) => setAnswers({...answers, [q.id]: e.target.value})}
                        className="text-brand-blue focus:ring-brand-blue"
                      />
                      <span className="text-sm font-medium text-brand-navy">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-brand-border pt-6 mt-8">
             <button onClick={handleSubmitQuiz} disabled={submitting} className="btn-primary w-full py-3">
               {submitting ? "Submitting..." : "Submit Assessment"}
             </button>
          </div>
        </div>
      )}
    </div>
  );
}
