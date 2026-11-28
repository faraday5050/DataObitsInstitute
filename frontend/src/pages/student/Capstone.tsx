import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Upload, CheckCircle, FileText, Lock, Download, Loader2, ArrowLeft } from "lucide-react";
import { marked } from "marked";

export default function Capstone() {
  const { projectId } = useParams(); // <-- Now uses projectId
  const navigate = useNavigate();
  
  const [project, setProject] = useState<any>(null);
  const [submission, setSubmission] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    Promise.all([
      api.get('/projects/'),
      api.get('/capstones/')
    ]).then(([pRes, sRes]) => {
      const pData = pRes.data.results ? pRes.data.results : pRes.data;
      const sData = sRes.data.results ? sRes.data.results : sRes.data;
      
      const foundProject = pData.find((p: any) => p.id.toString() === projectId);
      setProject(foundProject);
      
      if (foundProject) {
        const foundSub = sData.find((s: any) => s.project === foundProject.id);
        setSubmission(foundSub);
      }
      
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchData();
  }, [projectId]);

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

  // --- SKELETON LOADING STATE ---
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto pb-12">
        {/* Back Button Skeleton */}
        <div className="h-5 bg-gray-200 rounded w-32 mb-6 animate-pulse"></div>

        {/* Main Card Skeleton */}
        <div className="card border-t-4 border-gray-200 p-6 md:p-8 animate-pulse">
          {/* Title Skeleton */}
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          
          {/* Description Paragraphs Skeleton */}
          <div className="space-y-3 mb-6">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-11/12"></div>
            <div className="h-4 bg-gray-200 rounded w-4/5"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mt-4"></div>
          </div>

          {/* Download Starter File Button Skeleton */}
          <div className="h-10 bg-gray-200 rounded-lg w-48 mb-8"></div>

          {/* Upload Area Skeleton */}
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center mt-4">
            <div className="w-10 h-10 bg-gray-200 rounded-full mx-auto mb-3"></div>
            <div className="h-5 bg-gray-200 rounded w-48 mx-auto mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-64 mx-auto mb-6"></div>
            <div className="h-10 bg-gray-200 rounded-lg w-64 mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) return <div className="p-8 text-center text-red-500">Project not found.</div>;

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <button onClick={() => navigate(-1)} className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
        <ArrowLeft size={16} /> Back to Projects
      </button>

      <div className="card border-t-4 border-t-brand-blue">
        <h2 className="text-3xl font-bold text-brand-navy mb-4">{project.title}</h2>
        
        <div className="prose max-w-none text-brand-text mb-6 break-words">
          <div dangerouslySetInnerHTML={{ __html: marked.parse(project.description || "") }} />
        </div>

        {project.starter_file && (
          <button 
            onClick={() => forceDownload(
              project.starter_file.startsWith('http') ? project.starter_file : `http://127.0.0.1:8000${project.starter_file}`, 
              "starter-file"
            )}
            className="btn-secondary mb-8 inline-flex items-center gap-2"
          >
            <Download size={16}/> Download Starter File
          </button>
        )}

        {submission ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mt-4">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle size={28} className="text-green-600" />
              <div>
                <p className="text-sm font-bold text-green-800 text-lg">
                  {submission.status === 'graded' ? "Graded!" : "Submitted Successfully!"}
                </p>
                <p className="text-xs text-green-700">
                  {submission.status === 'graded' 
                    ? `You scored ${submission.score}/100` 
                    : "Pending Instructor Review"}
                </p>
              </div>
            </div>
            
            <div className="space-y-2 mt-4">
              <p className="text-xs font-bold text-gray-600 uppercase tracking-wide">Your Uploaded Files:</p>
              {submission.files?.map((f: any, i: number) => (
                <div key={f.id} className="flex items-center justify-between p-2 bg-white rounded border border-gray-200">
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-brand-blue" />
                    <span className="text-sm text-brand-navy">File {i + 1}</span>
                  </div>
                  <button 
                    onClick={() => forceDownload(f.file_url, `submission_${i+1}`)}
                    className="text-brand-blue hover:underline text-xs font-bold flex items-center gap-1"
                  >
                    <Download size={12}/> Download
                  </button>
                </div>
              ))}
            </div>

            {submission.status === 'graded' && submission.feedback && (
              <div className="mt-4 p-4 bg-white border border-green-200 rounded text-sm text-gray-700">
                <p className="font-bold text-green-800 mb-1">Instructor Feedback:</p>
                <p className="leading-relaxed">{submission.feedback}</p>
              </div>
            )}
          </div>
        ) : (
          <UploadForm projectId={project.id} onUpload={fetchData} />
        )}
      </div>
    </div>
  );
}

function UploadForm({ projectId, onUpload }: { projectId: number, onUpload: () => void }) {
  const [files, setFiles] = useState<FileList | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!files || files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('project_id', projectId.toString());
    
    Array.from(files).forEach(f => {
      formData.append('files', f);
    });

    try {
      await api.post('/capstones/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onUpload(); 
    } catch (err: any) {
      console.error(err.response?.data);
      alert("Error uploading. Check the console for details.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-2 border-dashed border-brand-border rounded-lg p-8 text-center hover:bg-gray-50 mt-4">
      <Upload size={40} className="mx-auto text-brand-blue mb-3" />
      <p className="text-base font-bold text-brand-navy mb-1">Upload Capstone Deliverables</p>
      <p className="text-xs text-brand-muted mb-4">You can select multiple files at once (.pdf, .xlsx, .py, .pbix, etc).</p>
      
      <input 
        type="file" 
        multiple 
        className="block w-full max-w-xs mx-auto text-sm mb-6 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-pale file:text-brand-blue hover:file:bg-blue-100"
        onChange={e => setFiles(e.target.files)}
        required
      />
      <button type="submit" disabled={!files || uploading} className="btn-primary w-full max-w-xs mx-auto flex justify-center items-center gap-2">
        {uploading ? <Loader2 className="animate-spin" size={16}/> : <Upload size={16}/>}
        {uploading ? "Uploading..." : "Submit Capstone"}
      </button>
    </form>
  );
}