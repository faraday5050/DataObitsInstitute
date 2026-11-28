import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { 
  Award, Lock, AlertCircle, ShieldCheck, Download, Eye,
  CheckCircle, ArrowRight, Star, Trophy, Medal, Target, Zap, X
} from "lucide-react";

// --- SKELETON COMPONENTS ---
const SkeletonCertificateCard = () => (
  <div className="bg-gray-200 rounded-2xl p-1 h-full min-h-[280px] animate-pulse">
    <div className="bg-gray-100 rounded-xl p-6 h-full border border-gray-200">
      <div className="w-10 h-10 bg-gray-300 rounded-full mb-6"></div>
      <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
      <div className="h-6 bg-gray-300 rounded w-3/4 mb-3"></div>
      <div className="h-3 bg-gray-300 rounded w-1/3 mb-6"></div>
      
      <div className="flex justify-between items-center border-t border-gray-200 pt-4 mt-auto">
        <div className="flex gap-2">
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          <div className="space-y-1">
            <div className="h-2 bg-gray-300 rounded w-12"></div>
            <div className="h-2 bg-gray-300 rounded w-16"></div>
          </div>
        </div>
        <div className="flex gap-1">
          <div className="w-8 h-8 bg-gray-300 rounded-lg"></div>
          <div className="w-8 h-8 bg-gray-300 rounded-lg"></div>
        </div>
      </div>
    </div>
  </div>
);

const SkeletonInProgressCard = () => (
  <div className="card p-5 border border-gray-200 shadow-sm flex items-center gap-5 animate-pulse">
    <div className="w-16 h-16 rounded-full border-4 border-gray-200 shrink-0"></div>
    <div className="flex-1">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded w-24"></div>
    </div>
  </div>
);

export default function Certificates() {
  const [certificates, setCertificates] = useState<any[]>([]);
  const [inProgressCourses, setInProgressCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [previewCert, setPreviewCert] = useState<any>(null);

  useEffect(() => {
    Promise.all([
      api.get('/certificates/'),
      api.get('/student-progress/')
    ])
      .then(([certRes, progRes]) => {
        setCertificates(certRes.data);

        // Filter courses that are between 1% and 99% (Still in progress)
        const inProgress = progRes.data.filter(
          (c: any) => c.progress_percentage > 0 && c.progress_percentage < 100
        );
        setInProgressCourses(inProgress);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load certificates", err);
        setError(true);
        setLoading(false);
      });
  }, []);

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
      <div className="fade-in max-w-[1400px] mx-auto pb-12">
        {/* 1. HERO SKELETON */}
        <div className="relative mb-10 rounded-3xl overflow-hidden bg-gray-200 border border-gray-300 min-h-[300px] flex flex-col md:flex-row animate-pulse">
          <div className="relative z-20 p-8 md:p-12 md:w-3/5 flex flex-col justify-center">
            <div className="w-32 h-6 bg-gray-300 rounded-full mb-4"></div>
            <div className="h-12 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6 mb-8"></div>
            
            <div className="bg-gray-300/50 rounded-2xl p-4 flex items-center gap-4 w-fit">
              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
              <div>
                <div className="h-6 bg-gray-300 rounded w-12 mb-2"></div>
                <div className="h-2 bg-gray-300 rounded w-24"></div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. UNLOCKED CERTIFICATES SKELETON */}
        <div className="mb-12">
          <div className="h-8 bg-gray-200 rounded w-64 mb-6 animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <SkeletonCertificateCard key={i} />
            ))}
          </div>
        </div>

        {/* 3. ALMOST THERE SKELETON */}
        <div className="mb-12">
          <div className="h-6 bg-gray-200 rounded w-48 mb-6 animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(2)].map((_, i) => (
              <SkeletonInProgressCard key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) return <div className="p-8 text-center text-red-500 flex justify-center gap-2"><AlertCircle/> Failed to load certificates.</div>;

  return (
    <div className="fade-in max-w-[1400px] mx-auto pb-12">
      
      {/* PREVIEW MODAL */}
      {previewCert && (
        <div 
          className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setPreviewCert(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <div>
                <h3 className="font-bold text-brand-navy">{previewCert.course_title}</h3>
                <p className="text-xs text-brand-muted">Certificate ID: {previewCert.certificate_id}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => forceDownload(previewCert.file_url, `Certificate_${previewCert.course_title}.pdf`)}
                  className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
                >
                  <Download size={16}/> Download
                </button>
                <button
                  onClick={() => setPreviewCert(null)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X size={20}/>
                </button>
              </div>
            </div>
            <div className="flex-1 bg-gray-100 overflow-hidden">
              <iframe 
                src={previewCert.file_url} 
                className="w-full h-full"
                style={{ minHeight: '70vh' }}
                title="Certificate Preview"
              />
            </div>
          </div>
        </div>
      )}

      {/* HERO HEADER */}
      <div className="relative mb-10 rounded-3xl overflow-hidden bg-brand-navy border border-brand-blue/30 shadow-[0_0_40px_rgba(48,72,245,0.15)] flex flex-col md:flex-row min-h-[300px]">
        <div className="relative z-20 p-8 md:p-12 md:w-3/5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 w-fit">
            <Trophy size={14}/> Trophy Room
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">Achievements</span>
          </h1>
          <p className="text-brand-pale text-sm md:text-base leading-relaxed max-w-lg mb-8">
            Review and download your industry-recognized certificates. Complete all modules and capstones to unlock more credentials.
          </p>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 backdrop-blur-md w-fit">
            <div className="p-3 bg-yellow-500/20 rounded-full">
              <Medal size={24} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-black text-white leading-none">{certificates.length}</p>
              <p className="text-[10px] text-brand-pale uppercase font-bold tracking-wider mt-1">Certificates Earned</p>
            </div>
          </div>
        </div>

        <div className="relative md:absolute md:right-0 md:top-0 md:h-full md:w-1/2 z-10 hidden md:block overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&q=80&w=1000" 
            alt="Professional holding certificate" 
            className="w-full h-full object-cover object-top opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent"></div>
        </div>
      </div>

      {/* COMPLETED CERTIFICATES */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-brand-navy mb-6 flex items-center gap-2">
          <Star className="text-yellow-500" size={24} /> Unlocked Certificates
        </h2>

        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {certificates.map((cert: any) => (
              <div key={cert.id} className="relative group perspective-1000">
                <div className="bg-gradient-to-br from-[#064e3b] via-[#047857] to-[#022c22] rounded-2xl p-1 shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(16,185,129,0.3)]">
                  <div className="bg-[#064e3b]/90 rounded-xl p-6 border border-emerald-500/20 h-full relative overflow-hidden backdrop-blur-sm">
                    <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                      <ShieldCheck size={200} className="text-emerald-300" />
                    </div>
                    
                    <div className="absolute top-0 right-8 w-8 h-16 bg-gradient-to-b from-yellow-400 to-yellow-600 flex flex-col items-center justify-start pt-2 shadow-lg">
                      <div className="w-1.5 h-4 bg-yellow-800/30 mb-1"></div>
                      <div className="w-1.5 h-4 bg-yellow-800/30 mb-1"></div>
                      <div className="w-1.5 h-4 bg-yellow-800/30"></div>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[10px] border-b-[#064e3b]"></div>
                    </div>

                    <div className="relative z-10 flex flex-col h-full">
                      <Award size={40} className="text-yellow-400 mb-6" />
                      <p className="text-[10px] text-emerald-200 uppercase tracking-widest font-bold mb-1">Certificate of Completion</p>
                      <h3 className="text-xl font-bold text-white leading-tight mb-2 line-clamp-2">{cert.course_title}</h3>
                      <p className="text-xs text-emerald-100/70 mb-6 flex-1">Issued on {new Date(cert.issued_at).toLocaleDateString()}. Verified Credential.</p>
                      
                      <div className="flex items-center justify-between border-t border-emerald-500/30 pt-4 mt-auto">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-emerald-900 font-bold text-xs border border-yellow-300 shadow-inner">D</div>
                          <div>
                            <p className="text-[10px] text-white font-bold">Data Obits</p>
                            <p className="text-[8px] text-emerald-200">ID: {cert.certificate_id}</p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <button 
                            onClick={() => setPreviewCert(cert)}
                            className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-lg transition-colors border border-white/10" 
                            title="Preview"
                          >
                            <Eye size={18} />
                          </button>
                          <button 
                            onClick={() => forceDownload(cert.file_url, `Certificate_${cert.course_title}.pdf`)}
                            className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-lg transition-colors border border-white/10" 
                            title="Download PDF"
                          >
                            <Download size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center p-12 border-dashed border-2 bg-gray-50/50">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-brand-navy mb-2">Your Trophy Room Awaits</h3>
            <p className="text-sm text-brand-muted max-w-md mx-auto mb-6">
              You haven't completed any courses yet. Finish all lessons and capstones to unlock your first certificate.
            </p>
            <Link to="/app/courses" className="btn-primary">Continue Learning</Link>
          </div>
        )}
      </div>

      {/* IN PROGRESS */}
      {inProgressCourses.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xl font-bold text-brand-navy mb-6 flex items-center gap-2">
            <Target className="text-brand-blue" size={20} /> Almost There
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inProgressCourses.map((course: any) => (
              <div key={course.id} className="card p-5 border border-brand-border shadow-sm flex items-center gap-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-bl-full -mr-4 -mt-4"></div>
                <div className="relative w-16 h-16 flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="26" stroke="#f3f4f6" strokeWidth="6" fill="none" />
                    <circle cx="32" cy="32" r="26" stroke="#3048F5" strokeWidth="6" fill="none" strokeDasharray="163.3" strokeDashoffset={163.3 - (course.progress_percentage / 100) * 163.3} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-brand-navy">{course.progress_percentage}%</span>
                  </div>
                </div>

                <div className="flex-1 relative z-10">
                  <h4 className="font-bold text-brand-navy text-sm line-clamp-1 mb-1">{course.title}</h4>
                  <p className="text-[11px] text-brand-muted mb-3">
                    You're <strong className="text-brand-blue">{Math.max(0, 85 - course.progress_percentage)}%</strong> away from the 85% certificate threshold.
                  </p>
                  <Link to={`/app/courses/${course.slug}`} className="text-[11px] font-bold text-brand-blue hover:underline flex items-center gap-1">
                    Finish Course <ArrowRight size={12}/>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BOTTOM BANNER */}
      <div className="mt-16 bg-gradient-to-r from-brand-navy to-[#1a2e5e] rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-brand-blue/20">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 opacity-5">
          <Award size={250} />
        </div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 opacity-5">
          <Zap size={200} />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-2/3">
            <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
              <ShieldCheck className="text-yellow-400" size={28} />
              The Value of Your Credential
            </h2>
            <p className="text-brand-pale text-sm leading-relaxed max-w-3xl">
              A Data Obits certificate is more than just a piece of paper; it is a testament to your dedication, technical proficiency, and practical problem-solving skills. Share your verified credentials on LinkedIn, add them to your resume, and showcase your portfolio to potential employers.
            </p>
          </div>
          <div className="md:w-1/3 flex justify-end w-full">
            <Link to="/app/courses" className="btn-primary py-3 px-8 text-sm shadow-[0_0_20px_rgba(48,72,245,0.4)] hover:shadow-[0_0_30px_rgba(48,72,245,0.7)] transition-all flex items-center gap-2 whitespace-nowrap bg-yellow-500 hover:bg-yellow-400 text-brand-navy font-bold border-none">
               Start New Pathway <ArrowRight size={18}/>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}