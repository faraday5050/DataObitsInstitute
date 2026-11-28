import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { 
  ArrowLeft, Video, Trash2, Save, GripVertical, Terminal, Type, 
  FileDown, Upload, Loader2, FileText, Image as ImageIcon, Database
} from "lucide-react";

export default function AdminLessonEditor() {
  const { id, lessonId } = useParams(); // id = moduleId, lessonId = editing
  const navigate = useNavigate();
  const isEditing = !!lessonId;

  const [title, setTitle] = useState("");
  const [blocks, setBlocks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // States for Lesson Resources
  const [resources, setResources] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [newResourceTitle, setNewResourceTitle] = useState("");
  const [newResourceDesc, setNewResourceDesc] = useState("");
  const [newResourceCategory, setNewResourceCategory] = useState("dataset");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      api.get(`/lessons/${lessonId}/`).then(res => {
        setTitle(res.data.title);
        setBlocks(res.data.content_blocks || []);
        setLoading(false);
      }).catch(() => {
        alert("Error loading lesson");
        navigate('/app/admin/courses');
      });

      // Fetch attached resources
      api.get(`/lesson-resources/?lesson=${lessonId}`)
        .then(res => {
          const data = res.data.results ? res.data.results : res.data;
          setResources(data);
        })
        .catch(err => console.error("Failed to load resources", err));
    } else {
      setLoading(false);
    }
  }, [lessonId, isEditing, navigate]);

  const addBlock = (type: string) => {
    if (type === 'file') return;
    setBlocks([...blocks, { id: Date.now(), type, content: "", url: "" }]);
  };

  const updateBlock = (blockId: number, field: string, value: string) => {
    setBlocks(blocks.map(b => b.id === blockId ? { ...b, [field]: value } : b));
  };

  const removeBlock = (blockId: number) => {
    setBlocks(blocks.filter(b => b.id !== blockId));
  };

  const handleSave = async () => {
    if (!title.trim()) return alert("Lesson title is required");
    
    try {
      if (isEditing) {
        // When editing, do NOT send 'module'. We only update title and blocks.
        const payload = { 
          title: title, 
          content_blocks: blocks
        };
        await api.patch(`/lessons/${lessonId}/`, payload);
        alert("Lesson updated successfully!");
      } else {
        // When creating, we need the module ID.
        const payload = { 
          title: title, 
          content_blocks: blocks, 
          module: Number(id), 
          order: 1, 
          is_published: true 
        };
        const res = await api.post('/lessons/', payload);
        alert("Lesson created successfully! You can now add resources below.");
        navigate(`/app/faraday-secure-domain/lessons/${res.data.id}/edit`);
        return;
      }
      navigate(-1); 
    } catch (err: any) {
      console.error("=== SAVE ERROR ===");
      console.error("Data:", err.response?.data);
      const errorMessage = JSON.stringify(err.response?.data || "Unknown error");
      alert(`Failed to save lesson.\nDjango says: ${errorMessage}`);
    }
  };

  // --- RESOURCE UPLOAD LOGIC ---
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !lessonId) return;

    if (!newResourceTitle.trim()) {
      alert("Please give this resource a title before uploading.");
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("lesson", lessonId);
    formData.append("title", newResourceTitle);
    formData.append("description", newResourceDesc);
    formData.append("category", newResourceCategory);
    formData.append("file", file);

    try {
      const res = await api.post('/lesson-resources/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResources([...resources, res.data]);
      setNewResourceTitle("");
      setNewResourceDesc("");
      setNewResourceCategory("dataset");
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error(err);
      alert("Failed to upload file. Check the console.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteResource = async (resourceId: number) => {
    if (!window.confirm("Delete this resource? Students will lose access to it.")) return;
    try {
      await api.delete(`/lesson-resources/${resourceId}/`);
      setResources(resources.filter(r => r.id !== resourceId));
    } catch (err) {
      alert("Failed to delete resource.");
    }
  };

  if (loading) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading editor...</div>;

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-6">
        <button onClick={() => navigate(-1)} className="text-brand-muted flex items-center gap-2 hover:text-brand-blue text-sm font-medium">
          <ArrowLeft size={16} /> Back
        </button>
        <button onClick={handleSave} className="btn-primary flex items-center gap-2 shadow-lg shadow-brand-blue/30">
          <Save size={18} /> {isEditing ? "Save Lesson Changes" : "Create Lesson"}
        </button>
      </div>

      <div className="card mb-6 border-l-4 border-brand-blue">
        <label className="block text-sm font-bold text-brand-navy mb-2">Lesson Title</label>
        <input 
          type="text" 
          className="input-field text-xl font-bold py-3" 
          placeholder="e.g. Introduction to SQL"
          value={title} 
          onChange={e => setTitle(e.target.value)} 
        />
      </div>

      {/* Blocks Area */}
      <h3 className="text-lg font-bold text-brand-navy mb-4">Lesson Content</h3>
      <div className="space-y-4 mb-8">
        {blocks.map((block) => (
          <div key={block.id} className="card p-4 flex gap-4 group border-l-4 border-gray-300 bg-white shadow-sm relative">
            <div className="text-gray-300 mt-2 cursor-grab"><GripVertical size={20}/></div>
            <div className="flex-1">
              {block.type === 'text' && (
                <div>
                  <label className="block text-xs font-bold text-brand-muted mb-1 flex items-center gap-1"><Type size={14}/> Markdown Text Block</label>
                  <textarea 
                    className="w-full min-h-[150px] p-4 border border-brand-border rounded-lg focus:ring-2 focus:ring-brand-blue focus:outline-none text-brand-text font-mono text-sm"
                    placeholder="Write your lesson content here. Markdown is supported."
                    value={block.content}
                    onChange={e => updateBlock(block.id, 'content', e.target.value)}
                  />
                </div>
              )}
              {block.type === 'video' && (
                <div>
                  <label className="block text-xs font-bold text-brand-muted mb-1 flex items-center gap-1"><Video size={14}/> Video Block</label>
                  <input 
                    type="text" className="input-field mb-2" placeholder="https://www.youtube.com/watch?v=..." 
                    value={block.url} onChange={e => updateBlock(block.id, 'url', e.target.value)}
                  />
                </div>
              )}
              {block.type === 'sql_lab' && (
                <div>
                  <label className="block text-xs font-bold text-brand-muted mb-1 flex items-center gap-1"><Terminal size={14}/> SQL Lab Block</label>
                  <p className="text-sm text-brand-muted bg-brand-pale/50 p-3 rounded">This will render an interactive SQL editor for the student.</p>
                </div>
              )}
            </div>
            <button onClick={() => removeBlock(block.id)} className="text-red-400 hover:text-red-600 p-2 opacity-0 group-hover:opacity-100 transition-opacity self-start">
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>

      {/* Add Block Buttons */}
      <div className="flex flex-wrap gap-4 justify-center border-t border-brand-border pt-6 mb-12">
        <button onClick={() => addBlock('text')} className="btn-secondary flex items-center gap-2 bg-white">
          <Type size={18} /> Add Text
        </button>
        <button onClick={() => addBlock('video')} className="btn-secondary flex items-center gap-2 bg-white">
          <Video size={18} /> Add Video
        </button>
        <button onClick={() => addBlock('sql_lab')} className="btn-secondary flex items-center gap-2 bg-white">
          <Terminal size={18} /> Add SQL Lab
        </button>
      </div>

      {/* --- LESSON RESOURCES SECTION --- */}
      {isEditing ? (
        <div className="card border-t-4 border-t-brand-blue p-6 bg-brand-pale/20">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-brand-navy mb-1 flex items-center gap-2">
              <FileDown size={24} className="text-brand-blue" /> Lesson Attachments
            </h3>
            <p className="text-sm text-brand-muted">Upload datasets, code scripts, PDFs, and images for this lesson.</p>
          </div>

          {/* Existing Resources List */}
          <div className="space-y-3 mb-8">
            {resources.length === 0 && (
              <p className="text-sm text-brand-muted italic bg-white p-4 rounded-lg border border-dashed text-center">No resources uploaded yet.</p>
            )}
            {resources.map(res => (
              <div key={res.id} className="flex items-center justify-between p-3 bg-white border border-brand-border rounded-lg shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-brand-blue rounded-md">
                    {res.category === 'dataset' ? <Database size={16}/> : res.category === 'image' ? <ImageIcon size={16}/> : <FileText size={16}/>}
                  </div>
                  <div>
                    <p className="font-bold text-brand-navy text-sm">{res.title}</p>
                    <p className="text-xs text-brand-muted">{res.category} • {res.description || "No description"}</p>
                  </div>
                </div>
                <button onClick={() => handleDeleteResource(res.id)} className="text-red-400 hover:text-red-600 p-2">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Upload New Resource */}
          <div className="bg-white p-4 rounded-xl border border-brand-border">
            <h4 className="font-bold text-brand-navy mb-3 text-sm">Upload New Resource</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-brand-navy mb-1">Resource Title</label>
                <input type="text" className="input-field text-sm" placeholder="e.g. October Dataset" value={newResourceTitle} onChange={e => setNewResourceTitle(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-navy mb-1">Category</label>
                <select className="input-field text-sm" value={newResourceCategory} onChange={e => setNewResourceCategory(e.target.value)}>
                  <option value="dataset">Dataset (CSV, Excel)</option>
                  <option value="starter">Starter File (PBIX, IPYNB)</option>
                  <option value="code">Code Example (SQL, PY)</option>
                  <option value="cheat_sheet">Cheat Sheet / PDF</option>
                  <option value="image">Visual Reference (Image)</option>
                  <option value="guide">Reference Guide</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-xs font-bold text-brand-navy mb-1">Description (Optional)</label>
              <input type="text" className="input-field text-sm" placeholder="Briefly explain what this file is for" value={newResourceDesc} onChange={e => setNewResourceDesc(e.target.value)} />
            </div>

            <div className="flex items-center gap-3">
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" id="resource-upload" />
              <label htmlFor="resource-upload" className={`btn-primary cursor-pointer flex items-center gap-2 text-sm ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
                {isUploading ? <Loader2 className="animate-spin" size={16}/> : <Upload size={16}/>} 
                {isUploading ? "Uploading..." : "Select & Upload File"}
              </label>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
          <p className="text-sm text-yellow-800 font-medium">Please save the lesson first before uploading attachments.</p>
        </div>
      )}
    </div>
  );
}