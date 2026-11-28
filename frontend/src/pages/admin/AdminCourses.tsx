import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { Plus, BookOpen, AlertCircle, Image as ImageIcon, FileUp, DollarSign } from "lucide-react";

export default function AdminCourses() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("0");
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  // Capstone State
  const [capstoneTitle, setCapstoneTitle] = useState("");
  const [capstoneDescription, setCapstoneDescription] = useState("");
  const [starterFile, setStarterFile] = useState<File | null>(null);
  
  // Edit State
  const [editingCourseId, setEditingCourseId] = useState<number | null>(null);

  const loadCourses = () => {
    api.get('/courses/')
      .then(res => {
        const data = res.data.results ? res.data.results : res.data;
        setCourses(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  };

  useEffect(() => { loadCourses(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", title.toLowerCase().replace(/ /g, '-'));
    formData.append("description", description);
    formData.append("price", price); // <-- SENDING PRICE TO BACKEND
    formData.append("is_published", "true");
    
    // Append Capstone data
    formData.append("capstone_title", capstoneTitle);
    formData.append("capstone_description", capstoneDescription);
    
    if (imageFile) formData.append("image", imageFile);
    if (starterFile) formData.append("capstone_starter_file", starterFile);

    try {
      if (editingCourseId) {
        await api.patch(`/courses/${editingCourseId}/`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert("Course Updated!");
      } else {
        await api.post('/courses/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert("Course Created!");
      }
      
      // Reset form
      setTitle(""); setDescription(""); setPrice("0"); setImageFile(null);
      setCapstoneTitle(""); setCapstoneDescription(""); setStarterFile(null);
      setEditingCourseId(null);
      loadCourses();
    } catch (err) {
      console.error(err);
      alert("Error saving course. Check console.");
    }
  };

  const startEdit = (course: any) => {
    setEditingCourseId(course.id);
    setTitle(course.title);
    setDescription(course.description);
    setPrice(course.price ? course.price.toString() : "0");
    setCapstoneTitle(course.capstone_title || "");
    setCapstoneDescription(course.capstone_description || "");
    setImageFile(null);
    setStarterFile(null);
    window.scrollTo(0, 0);
  };

  const cancelEdit = () => {
    setEditingCourseId(null);
    setTitle(""); setDescription(""); setPrice("0"); setImageFile(null);
    setCapstoneTitle(""); setCapstoneDescription(""); setStarterFile(null);
  };

  if (loading) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading Course Builder...</div>;
  if (error) return <div className="p-8 text-center text-red-500 flex justify-center items-center gap-2"><AlertCircle/> Failed to load courses.</div>;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-brand-navy">Course Builder</h2>
        <p className="text-brand-muted mt-1">Create and manage your academy's curriculum.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Create/Edit Form */}
        <div className="card h-fit border-t-4 border-t-brand-blue">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-brand-navy flex items-center gap-2">
              {editingCourseId ? <BookOpen size={20} className="text-brand-blue" /> : <Plus size={20} className="text-brand-blue" />} 
              {editingCourseId ? "Edit Course" : "Create New Course"}
            </h3>
            {editingCourseId && (
              <button onClick={cancelEdit} className="text-red-500 hover:bg-red-50 p-1 rounded text-sm font-medium">Cancel</button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Course Title</label>
              <input type="text" className="input-field" required placeholder="e.g. Data Analytics Pathway" value={title} onChange={e => setTitle(e.target.value)} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5 flex items-center gap-2">
                <DollarSign size={16}/> Price (NGN)
              </label>
              <input 
                type="number" 
                className="input-field" 
                required 
                placeholder="e.g. 15000" 
                value={price} 
                onChange={e => setPrice(e.target.value)} 
                min="0"
              />
              <p className="text-[10px] text-brand-muted mt-1">Set to 0 to make the course completely free.</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1.5 flex items-center gap-2"><ImageIcon size={16}/> Cover Image</label>
              <input type="file" accept="image/*" className="input-field py-2" onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)} />
              {editingCourseId && <p className="text-[10px] text-brand-muted mt-1">Leave blank to keep existing image.</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Description</label>
              <textarea className="input-field" rows={3} required placeholder="What will students learn?" value={description} onChange={e => setDescription(e.target.value)} />
            </div>

            {/* CAPSTONE SETUP */}
            <div className="pt-4 border-t border-brand-border">
              <h4 className="text-sm font-bold text-brand-navy mb-3">Capstone Project Setup</h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Capstone Title</label>
                  <input type="text" className="input-field" placeholder="e.g. Final SQL Analysis Project" value={capstoneTitle} onChange={e => setCapstoneTitle(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Capstone Instructions</label>
                  <textarea className="input-field" rows={3} placeholder="Explain what the student needs to do..." value={capstoneDescription} onChange={e => setCapstoneDescription(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 flex items-center gap-2"><FileUp size={16}/> Starter File (Dataset/PDF)</label>
                  <input type="file" className="input-field py-2" onChange={e => setStarterFile(e.target.files ? e.target.files[0] : null)} />
                </div>
              </div>
            </div>
            
            <button type="submit" className={`w-full py-3 rounded-lg font-bold text-white transition-colors mt-6 ${editingCourseId ? 'bg-brand-navy hover:bg-brand-deepNavy' : 'bg-brand-blue hover:bg-blue-700'}`}>
              {editingCourseId ? "Save Changes" : "Create Course"}
            </button>
          </form>
        </div>

        {/* Existing Courses List */}
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-bold mb-4 text-brand-navy">Manage Curriculum</h3>
          
          {courses.length === 0 ? (
            <div className="text-center p-8 border-dashed border-2 rounded-xl">
              <BookOpen size={32} className="mx-auto text-brand-muted mb-2" />
              <p className="text-brand-muted">No courses created yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {courses.map((course: any) => (
                <div key={course.id} className="border border-brand-border rounded-xl p-4 hover:border-brand-blue transition-colors group flex gap-4">
                  
                  <div className="w-28 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 relative">
                    {course.image ? (
                       <img src={course.image.startsWith('http') ? course.image : `http://127.0.0.1:8000${course.image}`} alt={course.title} className="w-full h-full object-cover" />
                    ) : (
                       <div className="w-full h-full flex items-center justify-center text-gray-300"><ImageIcon size={24}/></div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-brand-navy text-lg">{course.title}</h4>
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                          ₦{course.price || 0}
                        </span>
                      </div>
                      <div className="flex gap-2">
                         <button onClick={() => startEdit(course)} className="text-brand-blue text-xs font-bold hover:underline">Edit</button>
                      </div>
                    </div>
                    <p className="text-sm text-brand-muted mb-3 line-clamp-2">{course.description}</p>
                    
                    <div className="flex items-center justify-between bg-brand-pale/50 p-2.5 rounded-lg">
                      <div className="text-xs text-brand-navy font-medium">
                        Modules: <span className="font-bold">{course.modules?.length || 0}</span>
                      </div>
                      <Link to={`/app/faraday-secure-domain/curriculum/${course.slug}`} className="text-brand-blue text-xs font-semibold hover:underline">
                        Manage Modules &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}