import { useEffect, useState } from "react";
import api from "../../lib/api";
import { FileText, Download, Search, Database, FileSpreadsheet, BookOpen } from "lucide-react";

export default function ResourceLibrary() {
  const [resources, setResources] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get('/resources/').then(res => {
      const data = res.data.results ? res.data.results : res.data;
      setResources(Array.isArray(data) ? data : []);
    }).catch(err => {
      console.error("Failed to load resources:", err);
      setResources([]);
    });
  }, []);

  const filteredResources = resources.filter((r: any) => 
    r.title.toLowerCase().includes(search.toLowerCase()) || 
    r.category.toLowerCase().includes(search.toLowerCase())
  );

  // Helper to construct full URL
  const getBackendUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith('http')) return url;
    const hostname = window.location.hostname;
    const backendHost = hostname === 'localhost' || hostname === '127.0.0.1' 
      ? 'http://127.0.0.1:8000' 
      : `http://${hostname}:8000`;
    return `${backendHost}${url.startsWith('/') ? '' : '/'}${url}`;
  };

  // Force download logic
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
      // Fallback: Open in a new tab if fetch fails
      window.open(url, '_blank');
    }
  };

  const getIcon = (category: string) => {
    switch (category) {
      case 'dataset': return <Database size={24} className="text-green-600"/>;
      case 'cheat_sheet': return <FileSpreadsheet size={24} className="text-brand-blue"/>;
      case 'template': return <FileText size={24} className="text-orange-500"/>;
      default: return <BookOpen size={24} className="text-purple-600"/>;
    }
  };

  return (
    <div className="fade-in max-w-[1400px] mx-auto pb-12">
      {/* Hero Header */}
      <div className="relative mb-10 rounded-3xl overflow-hidden bg-brand-navy border border-brand-blue/30 shadow-xl p-8 md:p-12">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Resource Library</h1>
          <p className="text-brand-pale text-sm mb-6">Download cheat sheets, datasets, templates, and interview prep materials.</p>
          
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search resources..." 
              className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((r: any) => (
          <div key={r.id} className="card p-0 overflow-hidden border border-brand-border shadow-sm hover:shadow-lg transition-all group flex flex-col">
            <div className="p-6 flex-1">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-gray-50 rounded-xl">
                  {getIcon(r.category)}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded">
                    {r.category.replace('_', ' ')}
                  </span>
                  <h3 className="font-bold text-brand-navy text-lg leading-tight mt-2 line-clamp-1">{r.title}</h3>
                </div>
              </div>
              <p className="text-sm text-brand-muted line-clamp-3 mb-4">{r.description || "No description provided."}</p>
            </div>
            
            <div className="p-4 border-t border-gray-100 bg-gray-50">
              <button 
                onClick={() => forceDownload(
                  getBackendUrl(r.file), 
                  r.title.includes('.') ? r.title : `${r.title}.${r.file.split('.').pop()}`
                )}
                className="w-full flex items-center justify-center gap-2 bg-white border border-brand-border text-brand-navy font-bold text-xs py-2.5 rounded-lg hover:bg-brand-navy hover:text-white transition-colors"
              >
                <Download size={16}/> Download Resource
              </button>
            </div>
          </div>
        ))}
        {filteredResources.length === 0 && (
          <div className="col-span-3 card text-center p-12 border-dashed border-2">
            <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-brand-navy mb-1">No resources found</h3>
            <p className="text-sm text-brand-muted">Try a different search term or check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}