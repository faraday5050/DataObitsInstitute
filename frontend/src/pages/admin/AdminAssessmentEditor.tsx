import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { 
  ArrowLeft, Plus, Trash2, Edit2, Save, X, FileUp, HelpCircle, 
  Upload, Loader2, FileText 
} from "lucide-react";

export default function AdminAssessmentEditor() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  
  const [view, setView] = useState<'list' | 'questions'>('list');
  
  const [assessments, setAssessments] = useState<any[]>([]);
  const [activeAssessment, setActiveAssessment] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Create Form State
  const [title, setTitle] = useState("");
  const [type, setType] = useState("quiz");
  const [instructions, setInstructions] = useState("");
  const [passingScore, setPassingScore] = useState(70);
  const [attachment, setAttachment] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Edit Modal State
  const [editingAssessment, setEditingAssessment] = useState<any>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editType, setEditType] = useState("quiz");
  const [editInstructions, setEditInstructions] = useState("");
  const [editPassingScore, setEditPassingScore] = useState(70);
  const [editAttachment, setEditAttachment] = useState<File | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Question Form State
  const [prompt, setPrompt] = useState("");
  const [qType, setQType] = useState("mcq");
  const [options, setOptions] = useState("");
  const [correct, setCorrect] = useState("");

  const fetchAssessments = async () => {
    try {
      const res = await api.get(`/assessments/?module=${moduleId}`);
      const data = res.data.results ? res.data.results : res.data;
      setAssessments(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssessments();
  }, [moduleId]);

  // --- CREATE ---
  const handleCreateAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");

    const formData = new FormData();
    formData.append("module", moduleId!);
    formData.append("title", title);
    formData.append("assessment_type", type);
    formData.append("instructions", instructions);
    formData.append("passing_score", passingScore.toString());
    if (attachment) formData.append("attachment", attachment);

    try {
      await api.post('/assessments/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setTitle("");
      setInstructions("");
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchAssessments();
    } catch (err) {
      console.error(err);
      alert("Failed to create assessment.");
    }
  };

  // --- EDIT ---
  const openEditModal = (assessment: any) => {
    setEditingAssessment(assessment);
    setEditTitle(assessment.title);
    setEditType(assessment.assessment_type || 'quiz');
    setEditInstructions(assessment.instructions || '');
    setEditPassingScore(assessment.passing_score);
    setEditAttachment(null);
  };

  const handleUpdateAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAssessment) return;
    
    setSavingEdit(true);
    const formData = new FormData();
    formData.append("title", editTitle);
    formData.append("assessment_type", editType);
    formData.append("instructions", editInstructions);
    formData.append("passing_score", editPassingScore.toString());
    if (editAttachment) formData.append("attachment", editAttachment);

    try {
      await api.patch(`/assessments/${editingAssessment.id}/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setEditingAssessment(null);
      fetchAssessments();
      alert("Assessment updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update assessment.");
    } finally {
      setSavingEdit(false);
    }
  };

  // --- DELETE ---
  const handleDeleteAssessment = async (id: number) => {
    if (!window.confirm("Delete this assessment? Student data will be lost.")) return;
    try {
      await api.delete(`/assessments/${id}/`);
      fetchAssessments();
    } catch (err) {
      alert("Failed to delete.");
    }
  };

  // --- QUESTIONS ---
  const handleManageQuestions = async (assessment: any) => {
    if (assessment.assessment_type === 'practical') {
      return alert("Practical assessments do not have questions. Students will upload a file.");
    }
    setActiveAssessment(assessment);
    setView('questions');
    try {
      const res = await api.get(`/assessments/${assessment.id}/`);
      setActiveAssessment(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchActiveAssessment = async () => {
    if (!activeAssessment) return;
    try {
      const res = await api.get(`/assessments/${activeAssessment.id}/`);
      setActiveAssessment(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAssessment) return;

    const parsedOptions = qType === 'mcq' ? options.split(',').map(o => o.trim()) : ["True", "False"];
    
    try {
      await api.post('/questions/', {
        assessment: activeAssessment.id,
        prompt,
        question_type: qType,
        options: parsedOptions,
        correct_answer: correct,
        points: 1
      });
      setPrompt(""); setOptions(""); setCorrect("");
      fetchActiveAssessment();
    } catch (err) {
      console.error(err);
      alert("Error adding question.");
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse">Loading...</div>;

  // ==========================================
  // VIEW 2: MANAGE QUESTIONS
  // ==========================================
  if (view === 'questions') {
    return (
      <div className="max-w-4xl mx-auto pb-20">
        <button onClick={() => setView('list')} className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
          <ArrowLeft size={16} /> Back to Assessments
        </button>

        <div className="card mb-8 bg-brand-navy text-white border-none">
          <h2 className="text-2xl font-bold mb-1">{activeAssessment?.title}</h2>
          <p className="text-brand-pale text-sm">Manage Multiple Choice and True/False questions.</p>
        </div>

        <div className="space-y-4 mb-8">
          {activeAssessment?.questions?.map((q: any, i: number) => (
            <div key={q.id} className="card p-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold text-brand-blue uppercase bg-brand-pale px-2 py-1 rounded">{q.question_type}</span>
                  <h4 className="font-bold text-brand-navy mt-2">{i + 1}. {q.prompt}</h4>
                  <div className="mt-2 text-sm text-brand-muted">
                    <p>Options: {q.options?.join(', ')}</p>
                    <p className="text-green-600 font-medium">Correct: {q.correct_answer}</p>
                  </div>
                </div>
                <button onClick={async () => {
                  if(window.confirm("Delete question?")) {
                     await api.delete(`/questions/${q.id}/`);
                     fetchActiveAssessment();
                  }
                }} className="text-red-400 hover:text-red-600 p-1">
                  <Trash2 size={16}/>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="card border-t-4 border-t-brand-blue">
          <h3 className="font-bold text-lg mb-4 text-brand-navy flex items-center gap-2"><Plus size={18}/> Add New Question</h3>
          <form onSubmit={handleAddQuestion} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Question Prompt</label>
              <input type="text" className="input-field" required value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="e.g. What does SQL stand for?" />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium mb-1">Type</label>
                 <select className="input-field" value={qType} onChange={e => setQType(e.target.value)}>
                   <option value="mcq">Multiple Choice</option>
                   <option value="tf">True/False</option>
                 </select>
               </div>
               <div>
                 <label className="block text-sm font-medium mb-1">Correct Answer</label>
                 <input type="text" className="input-field" required value={correct} onChange={e => setCorrect(e.target.value)} placeholder="Must match an option exactly" />
               </div>
            </div>
            {qType === 'mcq' && (
              <div>
                <label className="block text-sm font-medium mb-1">Options (Comma separated)</label>
                <input type="text" className="input-field" required value={options} onChange={e => setOptions(e.target.value)} placeholder="e.g. Option A, Option B, Option C" />
              </div>
            )}
            <button type="submit" className="btn-primary w-full py-2">Add Question</button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 1: LIST ALL ASSESSMENTS
  // ==========================================
  return (
    <div className="max-w-4xl mx-auto pb-20">
      <button onClick={() => navigate(-1)} className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
        <ArrowLeft size={16} /> Back to Curriculum
      </button>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Module Assessments</h2>
        <p className="text-brand-muted">Manage all quizzes and practical assignments for this module.</p>
      </div>

      <div className="space-y-4 mb-12">
        {assessments.map((a) => (
          <div key={a.id} className="card p-5 flex justify-between items-center border-l-4 border-brand-blue">
            <div>
              <h4 className="font-bold text-brand-navy text-lg flex items-center gap-2">
                {a.title}
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${a.assessment_type === 'practical' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                  {a.assessment_type || 'Quiz'}
                </span>
              </h4>
              <p className="text-xs text-brand-muted mt-1">Passing Score: {a.passing_score}%</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEditModal(a)} className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1">
                <Edit2 size={14} /> Edit
              </button>
              {a.assessment_type !== 'practical' && (
                <button onClick={() => handleManageQuestions(a)} className="btn-secondary py-1.5 px-4 text-xs flex items-center gap-2">
                  <HelpCircle size={14} /> Questions
                </button>
              )}
              <button onClick={() => handleDeleteAssessment(a.id)} className="text-red-400 hover:text-red-600 p-2">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
        {assessments.length === 0 && (
          <p className="text-center text-brand-muted py-8 bg-gray-50 rounded-xl border border-dashed">No assessments created for this module yet.</p>
        )}
      </div>

      {/* Create Form */}
      <div className="card border-t-4 border-t-brand-blue">
        <h3 className="font-bold text-lg mb-4 text-brand-navy flex items-center gap-2"><Plus size={18}/> Create New Assessment</h3>
        <form onSubmit={handleCreateAssessment} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Assessment Title</label>
              <input type="text" className="input-field" required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Excel Cleaning Task" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select className="input-field" value={type} onChange={e => setType(e.target.value)}>
                <option value="quiz">Auto-Graded Quiz</option>
                <option value="practical">Practical File Upload</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Passing Score (%)</label>
            <input type="number" className="input-field" required value={passingScore} onChange={e => setPassingScore(Number(e.target.value))} min="1" max="100" />
          </div>

          {type === 'practical' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Instructions</label>
                <textarea className="input-field" rows={3} value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Describe what the student needs to do..." />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 flex items-center gap-2"><FileUp size={16}/> Attach Starter File (Optional)</label>
                <input type="file" ref={fileInputRef} onChange={e => setAttachment(e.target.files ? e.target.files[0] : null)} className="input-field py-2 text-sm" />
              </div>
            </>
          )}

          <button type="submit" className="btn-primary w-full py-2">Create Assessment</button>
        </form>
      </div>

      {/* EDIT MODAL */}
      {editingAssessment && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button onClick={() => setEditingAssessment(null)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500">
              <X size={20}/>
            </button>
            <h3 className="text-xl font-bold text-brand-navy mb-4">Edit Assessment</h3>
            
            <form onSubmit={handleUpdateAssessment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Assessment Title</label>
                <input type="text" className="input-field" required value={editTitle} onChange={e => setEditTitle(e.target.value)} />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select className="input-field" value={editType} onChange={e => setEditType(e.target.value)}>
                  <option value="quiz">Auto-Graded Quiz</option>
                  <option value="practical">Practical File Upload</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Passing Score (%)</label>
                <input type="number" className="input-field" required value={editPassingScore} onChange={e => setEditPassingScore(Number(e.target.value))} min="1" max="100" />
              </div>

              {editType === 'practical' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1">Instructions</label>
                    <textarea className="input-field" rows={3} value={editInstructions} onChange={e => setEditInstructions(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 flex items-center gap-2"><FileUp size={16}/> Replace Starter File (Optional)</label>
                    <input type="file" onChange={e => setEditAttachment(e.target.files ? e.target.files[0] : null)} className="input-field py-2 text-sm" />
                  </div>
                </>
              )}

              <button type="submit" disabled={savingEdit} className="btn-primary w-full py-3 flex justify-center items-center gap-2 mt-4">
                {savingEdit ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>}
                {savingEdit ? "Saving..." : "Update Assessment"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}