import { 
  FileText, Download, FileCode2, Database, Image as ImageIcon, 
  FileSpreadsheet, Loader2 
} from "lucide-react";
import { useState } from "react";

const getFileExtension = (url: string) => {
  if (!url) return "";
  return url.split('.').pop()?.toLowerCase() || "";
};

const getBackendUrl = (url: string) => {
  if (!url) return "";
  if (url.startsWith('http')) return url;
  const hostname = window.location.hostname;
  const backendHost = hostname === 'localhost' || hostname === '127.0.0.1' ? 'http://127.0.0.1:8000' : `http://${hostname}:8000`;
  return `${backendHost}${url.startsWith('/') ? '' : '/'}${url}`;
};

export default function LessonResourceList({ resources }: { resources: any[] }) {
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  if (!resources || resources.length === 0) return null;

  // Force download function specifically for code files
  const forceDownloadCode = async (url: string, filename: string, id: number) => {
    try {
      setDownloadingId(id);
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
      alert("Failed to download code file. Please try again.");
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="mb-12 mt-10">
      <h3 className="text-xl font-bold text-brand-navy mb-4 flex items-center gap-2 border-b border-brand-border pb-4">
        <FileText className="text-brand-blue" /> Lesson Resources
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((res) => {
          const fileUrl = res.file_url || res.url;
          const ext = getFileExtension(fileUrl);
          const fullUrl = getBackendUrl(fileUrl);
          
          // Construct a safe filename
          const filename = res.title.includes('.') 
            ? res.title 
            : `${res.title}.${ext}`;

          // Determine if this is a code file
          const isCodeFile = ["py", "sql", "txt"].includes(ext);

          let Icon = FileText;
          if (["png", "jpg", "jpeg", "webp"].includes(ext)) Icon = ImageIcon;
          else if (["csv", "xlsx", "xls"].includes(ext)) Icon = Database;
          else if (["pbix"].includes(ext)) Icon = FileSpreadsheet;
          else if (["sql", "py", "ipynb"].includes(ext)) Icon = FileCode2;

          return (
            <div 
              key={res.id} 
              className="flex flex-col bg-white border border-brand-border rounded-xl shadow-sm hover:shadow-md transition-shadow p-4"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2.5 bg-brand-pale text-brand-blue rounded-lg flex-shrink-0">
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-brand-navy text-sm truncate" title={res.title}>
                    {res.title}
                  </h4>
                  <p className="text-[10px] font-bold text-gray-400 uppercase mt-0.5">
                    {ext} File
                  </p>
                </div>
              </div>

              <p className="text-xs text-brand-muted mb-4 line-clamp-2 flex-1">
                {res.description || "No description provided."}
              </p>

              {/* CONDITIONAL RENDERING: Code uses JS fetch, others use standard anchor */}
              {isCodeFile ? (
                <button 
                  onClick={() => forceDownloadCode(fullUrl, filename, res.id)}
                  disabled={downloadingId === res.id}
                  className="w-full mt-auto py-2 px-4 bg-gray-50 hover:bg-brand-blue hover:text-white text-brand-navy text-xs font-bold rounded-lg border border-gray-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {downloadingId === res.id ? (
                    <><Loader2 className="animate-spin" size={14} /> Downloading...</>
                  ) : (
                    <><Download size={14} /> Download Code</>
                  )}
                </button>
              ) : (
                <a 
                  href={fullUrl} 
                  download={filename}
                  className="w-full mt-auto py-2 px-4 bg-gray-50 hover:bg-brand-blue hover:text-white text-brand-navy text-xs font-bold rounded-lg border border-gray-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Download size={14} /> Download Resource
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}