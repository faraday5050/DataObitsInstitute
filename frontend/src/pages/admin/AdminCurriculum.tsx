import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/api";
import { ArrowLeft, Plus, Edit2, Trash2, Check, X, FileText, ClipboardList } from "lucide-react";

export default function AdminCurriculum() {
  const { slug } = useParams();
  const [course, setCourse] = useState<any>(null);
  const [modules, setModules] = useState<any[]>([]);
  
  // Add Module State
  const [newModuleTitle, setNewModuleTitle] = useState("");

  // Edit Module State
  const [editingModule, setEditingModule] = useState<number | null>(null);
  const [editModuleTitle, setEditModuleTitle] = useState("");

  const loadCourse = () => {
    api.get('/courses/').then(res => {
      const data = res.data.results ? res.data.results : res.data;
      const found = data.find((c: any) => c.slug === slug);
      setCourse(found);
      if (found) {
        setModules(found.modules || []);
      }
    });
  };

  useEffect(() => { loadCourse(); }, [slug]);

  // --- MODULE ACTIONS ---
  const handleAddModule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModuleTitle || !course) return;
    try {
      await api.post('/modules/', {
        course: course.id,
        title: newModuleTitle,
        order: modules.length + 1,
        is_published: true
      });
      setNewModuleTitle("");
      loadCourse();
    } catch (err) {
      alert("Error adding module");
    }
  };

  const handleDeleteModule = async (moduleId: number) => {
    if (!window.confirm("Are you sure? This will delete the module AND all its lessons.")) return;
    try {
      await api.delete(`/modules/${moduleId}/`);
      loadCourse();
    } catch (err) {
      alert("Error deleting module");
    }
  };

  const handleSaveModuleEdit = async (moduleId: number) => {
    try {
      await api.patch(`/modules/${moduleId}/`, { title: editModuleTitle });
      setEditingModule(null);
      loadCourse();
    } catch (err) {
      alert("Error updating module");
    }
  };

  // --- LESSON ACTIONS ---
  const handleDeleteLesson = async (lessonId: number) => {
    if (!window.confirm("Are you sure you want to delete this lesson?")) return;
    try {
      await api.delete(`/lessons/${lessonId}/`);
      loadCourse();
    } catch (err) {
      alert("Error deleting lesson");
    }
  };

  if (!course) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <Link to="/app/admin/courses" className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
        <ArrowLeft size={16} /> Back to Courses
      </Link>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-brand-navy">Curriculum: {course.title}</h2>
      </div>

      {/* Add Module Form */}
      <form onSubmit={handleAddModule} className="flex gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm border border-brand-border">
        <input 
          type="text" 
          placeholder="New Module Title (e.g. Introduction to SQL)" 
          className="input-field py-2"
          value={newModuleTitle}
          onChange={e => setNewModuleTitle(e.target.value)}
        />
        <button type="submit" className="btn-primary whitespace-nowrap flex items-center gap-2">
          <Plus size={18}/> Add Module
        </button>
      </form>

      {/* Modules List */}
      <div className="space-y-6">
        {modules.map((module: any, index: number) => (
          <div key={module.id} className="card p-0 overflow-hidden shadow-md border-brand-border">
            
            {/* Module Header */}
            <div className="bg-brand-navy text-white p-4 flex justify-between items-center">
              {editingModule === module.id ? (
                <div className="flex items-center gap-2 flex-1">
                  <input type="text" className="input-field py-1 text-brand-navy" value={editModuleTitle} onChange={e => setEditModuleTitle(e.target.value)} />
                  <button onClick={() => handleSaveModuleEdit(module.id)} className="p-1.5 bg-green-500 rounded text-white hover:bg-green-600"><Check size={16}/></button>
                  <button onClick={() => setEditingModule(null)} className="p-1.5 bg-gray-500 rounded text-white hover:bg-gray-600"><X size={16}/></button>
                </div>
              ) : (
                <>
                 <h3 className="font-bold text-lg text-white select-none">Module {index + 1}: {module.title}</h3>
                  <div className="flex gap-2 items-center">
                    {/* ADDED: Manage Assessment Button */}
                    <Link to={`/app/faraday-secure-domain/modules/${module.id}/assessment`} className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-blue/20 text-brand-blue hover:bg-brand-blue hover:text-white rounded-lg transition-colors text-xs font-bold">
                      <ClipboardList size={14}/> Assessment
                    </Link>
                    <button onClick={() => { setEditingModule(module.id); setEditModuleTitle(module.title); }} className="p-2 bg-white/10 rounded hover:bg-white/20 transition-colors"><Edit2 size={16} /></button>
                    <button onClick={() => handleDeleteModule(module.id)} className="p-2 bg-red-500/20 text-red-300 rounded hover:bg-red-500/40 transition-colors"><Trash2 size={16} /></button>
                  </div>
                </>
              )}
            </div>
            
            <div className="p-4 bg-white">
              {/* Lessons List */}
              <div className="space-y-2 mb-4">
                {module.lessons?.map((lesson: any) => (
                  <div key={lesson.id} className="flex flex-col md:flex-row md:items-center gap-3 p-3 bg-gray-50 rounded-lg border border-brand-border">
                    <FileText size={18} className="text-brand-blue flex-shrink-0" />
                    <span className="text-sm font-medium flex-1 text-brand-navy">{lesson.title}</span>
                    <span className="text-[10px] uppercase font-bold text-brand-muted bg-gray-200 px-2 py-0.5 rounded">
                      {lesson.content_blocks?.length || 0} Blocks
                    </span>
                    
                    <div className="flex gap-2 ml-auto">
                      <Link to={`/app/faraday-secure-domain/lessons/${lesson.id}/edit`} className="text-brand-muted hover:text-brand-blue p-1">
                        <Edit2 size={16} />
                      </Link>
                      <button onClick={() => handleDeleteLesson(lesson.id)} className="text-brand-muted hover:text-red-500 p-1">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
                {module.lessons?.length === 0 && <p className="text-sm text-brand-muted italic">No lessons yet.</p>}
              </div>

              {/* Add Lesson Button */}
              <div>
                <Link to={`/app/faraday-secure-domain/modules/${module.id}/lessons/new`} className="btn-secondary w-full flex items-center justify-center gap-2 py-2 border-dashed border-2 text-brand-blue hover:bg-brand-pale">
                  <Plus size={16} /> Add New Lesson
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}