import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { BookOpen, ChevronRight, FileText, ArrowLeft, Lock } from "lucide-react";

export default function CapstoneCourseView() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/courses/'),
      api.get('/projects/'),
      api.get('/student-progress/')
    ]).then(([cRes, pRes, progRes]) => {
      const cData = cRes.data.results ? cRes.data.results : cRes.data;
      const pData = pRes.data.results ? pRes.data.results : pRes.data;
      const progData = progRes.data.results ? progRes.data.results : progRes.data;
      
      const foundCourse = cData.find((c: any) => c.id.toString() === courseId);
      const progress = progData.find((p: any) => p.id.toString() === courseId);

      setCourse(foundCourse);
      setProjects(pData.filter((p: any) => p.course.toString() === courseId));
      setIsUnlocked(progress ? progress.is_capstone_unlocked : false);
      setLoading(false);
    });
  }, [courseId]);

  if (loading) return <div className="p-8 text-center animate-pulse">Loading projects...</div>;
  if (!course) return <div className="p-8 text-center text-red-500">Course not found.</div>;

  if (!isUnlocked) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <Lock size={48} className="mx-auto text-orange-400 mb-4" />
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Capstone Locked</h2>
        <p className="text-brand-muted mb-6">You must complete all lessons and pass all assessments before you can access the capstone projects.</p>
        <button onClick={() => navigate('/app/capstones')} className="btn-primary">Back to Capstone Hub</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => navigate('/app/capstones')} className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
        <ArrowLeft size={16} /> Back to Capstone Hub
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-brand-navy mb-2">{course.title}</h2>
        <p className="text-brand-muted">Select a capstone project to view requirements and upload your work.</p>
      </div>

      <div className="space-y-4">
        {projects.map((p: any) => (
          <div key={p.id} className="card flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-brand-blue transition-colors">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-brand-pale rounded-xl text-brand-blue flex-shrink-0">
                <FileText size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-navy mb-1">{p.title}</h3>
                <p className="text-sm text-brand-muted line-clamp-2 max-w-xl">{p.description}</p>
              </div>
            </div>
            <Link 
              to={`/app/capstone/${p.id}`} // <--- CORRECT (Uses project ID)
              className="btn-primary py-2 px-6 whitespace-nowrap flex items-center gap-2 w-full md:w-auto"
            >
              View Project <ChevronRight size={16} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}