import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Plus, BookOpen, Trash2, Edit2, X } from "lucide-react";

export default function AdminProjects() {
  const [courses, setCourses] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  
  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const loadData = () => {
    api.get('/courses/').then(res => {
      const data = res.data.results ? res.data.results : res.data;
      setCourses(data);
    });
    api.get('/projects/').then(res => {
      const data = res.data.results ? res.data.results : res.data;
      setProjects(data);
    });
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse && !editingId) return alert("Please select a course first.");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (file) formData.append("starter_file", file);

    try {
      if (editingId) {
        // Edit existing
        await api.patch(`/projects/${editingId}/`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert("Project Updated!");
      } else {
        // Create new
        formData.append("course", selectedCourse.id);
        await api.post('/projects/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert("Project Created!");
      }
      
      setTitle(""); setDescription(""); setFile(null); setEditingId(null);
      loadData();
    } catch (err) {
      alert("Error saving project.");
    }
  };

  const handleEdit = (p: any) => {
    setEditingId(p.id);
    setTitle(p.title);
    setDescription(p.description);
    setFile(null);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this project?")) return;
    await api.delete(`/projects/${id}/`);
    loadData();
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-brand-navy">Capstone Manager</h2>
        <p className="text-brand-muted">Create and manage multiple Capstone Projects for each course.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create/Edit Form */}
        <div className="card h-fit">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-brand-navy flex items-center gap-2">
              {editingId ? <Edit2 size={20}/> : <Plus size={20}/>} 
              {editingId ? "Edit Project" : "Create Project"}
            </h3>
            {editingId && <button onClick={() => { setEditingId(null); setTitle(""); setDescription(""); }} className="text-red-500"><X size={18}/></button>}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!editingId && (
              <div>
                <label className="block text-sm font-medium mb-1.5">Select Course</label>
                <select className="input-field" onChange={e => setSelectedCourse(courses.find(c => c.id.toString() === e.target.value))} required>
                  <option value="">Choose a course...</option>
                  {courses.map((c: any) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-1.5">Project Title</label>
              <input type="text" className="input-field" required value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Instructions (Markdown)</label>
              <textarea className="input-field" rows={6} required value={description} onChange={e => setDescription(e.target.value)} placeholder="Use **bold**, # Headings, - lists..." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Starter File (Optional)</label>
              <input type="file" className="input-field py-2" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} />
            </div>
            <button type="submit" className="btn-primary w-full py-3">{editingId ? "Save Changes" : "Create Project"}</button>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-bold mb-4 text-brand-navy">All Projects</h3>
          <div className="space-y-4">
            {projects.map((p: any) => (
              <div key={p.id} className="border border-brand-border rounded-lg p-4 hover:border-brand-blue transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-brand-navy text-lg">{p.title}</h4>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(p)} className="text-brand-muted hover:text-brand-blue p-1"><Edit2 size={16}/></button>
                    <button onClick={() => handleDelete(p.id)} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={16}/></button>
                  </div>
                </div>
                <div className="text-sm text-brand-muted mb-4 line-clamp-2">{p.description}</div>
                <div className="flex items-center gap-4 text-xs font-medium text-brand-blue bg-brand-pale/50 p-2 rounded w-fit">
                  <BookOpen size={14}/> {courses.find(c => c.id === p.course)?.title || "Unknown Course"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}