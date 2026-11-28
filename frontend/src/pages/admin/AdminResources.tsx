import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Upload, FileText, Trash2, Download } from "lucide-react";

export default function AdminResources() {
  const [resources, setResources] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("cheat_sheet");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const fetchResources = () => {
    api.get('/resources/').then(res => {
      const data = res.data.results ? res.data.results : res.data;
      setResources(Array.isArray(data) ? data : []);
    });
  };

  useEffect(() => { fetchResources(); }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return alert("Title and File are required.");
    
    setUploading(true);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("file", file);

    try {
      await api.post('/resources/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert("Resource uploaded!");
      setTitle(""); setDescription(""); setFile(null);
      fetchResources();
    } catch (err) {
      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this resource?")) return;
    await api.delete(`/resources/${id}/`);
    fetchResources();
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-brand-navy mb-6">Resource Library Manager</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Upload Form */}
        <div className="card h-fit">
          <h3 className="font-bold text-lg mb-4 text-brand-navy flex items-center gap-2"><Upload size={18}/> Upload New Resource</h3>
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1">Title</label>
              <input type="text" className="input-field" required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. SQL Joins Cheat Sheet" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Description</label>
              <textarea className="input-field" rows={3} value={description} onChange={e => setDescription(e.target.value)} placeholder="Briefly describe this resource..." />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Category</label>
              <select className="input-field" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="cheat_sheet">Cheat Sheet</option>
                <option value="dataset">Dataset</option>
                <option value="template">Template</option>
                <option value="interview">Interview Prep</option>
                <option value="guide">Guide / Ebook</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">File (PDF, CSV, Excel)</label>
              <input type="file" className="input-field py-2" required onChange={e => setFile(e.target.files ? e.target.files[0] : null)} />
            </div>
            <button type="submit" disabled={uploading} className="btn-primary w-full py-2">
              {uploading ? "Uploading..." : "Upload Resource"}
            </button>
          </form>
        </div>

        {/* Existing Resources */}
        <div className="md:col-span-2 card p-0 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-brand-border">
              <tr>
                <th className="p-4 font-bold text-brand-navy">Title</th>
                <th className="p-4 font-bold text-brand-navy">Category</th>
                <th className="p-4 font-bold text-brand-navy text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {resources.map((r: any) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-bold text-brand-navy">{r.title}</p>
                    <p className="text-xs text-brand-muted line-clamp-1">{r.description}</p>
                  </td>
                  <td className="p-4">
                    <span className="bg-blue-50 text-brand-blue text-[10px] font-bold px-2 py-1 rounded uppercase">{r.category.replace('_', ' ')}</span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <a href={`http://127.0.0.1:8000${r.file}`} target="_blank" rel="noreferrer" className="text-brand-muted hover:text-brand-blue"><Download size={16}/></a>
                      <button onClick={() => handleDelete(r.id)} className="text-red-400 hover:text-red-600"><Trash2 size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))}
              {resources.length === 0 && (
                <tr><td colSpan={3} className="p-8 text-center text-brand-muted">No resources uploaded yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}