import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/api";
import { Lock, Unlock, Upload, FileText, CheckCircle } from "lucide-react";

export default function CapstoneProject() {
  const { courseId } = useParams();
  const [course, setCourse] = useState<any>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    // Fetch course data and check progress
    api.get('/courses/').then(res => {
      const data = res.data.results ? res.data.results : res.data;
      const found = data.find((c: any) => c.id.toString() === courseId);
      setCourse(found);
      
      // Simple check: you can replace this with a real endpoint that checks completion
      const totalLessons = found.modules?.reduce((acc: number, m: any) => acc + (m.lessons?.length || 0), 0) || 0;
      // Assume unlocked for demo purposes if they have progress
      setIsUnlocked(true); 
    });
  }, [courseId]);

  if (!course) return <div className="p-8 text-center animate-pulse">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-brand-navy mb-2">Capstone Project</h1>
      <p className="text-brand-muted mb-8">{course.title}</p>

      {!isUnlocked ? (
        <div className="card text-center p-12 border-dashed border-2">
          <Lock size={48} className="mx-auto text-red-500 mb-4" />
          <h2 className="text-xl font-bold text-brand-navy mb-2">Project Locked</h2>
          <p className="text-brand-muted">Complete all lessons and assessments in this course to unlock the Capstone Project.</p>
        </div>
      ) : (
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-green-100 rounded-full text-green-600"><Unlock size={24}/></div>
            <h2 className="text-xl font-bold text-brand-navy">Project Unlocked</h2>
          </div>
          
          <p className="text-brand-text mb-6">Download the dataset, build your final report, and upload it here.</p>
          
          <div className="border border-brand-border rounded-lg p-6 text-center bg-gray-50">
            <Upload size={32} className="mx-auto text-brand-muted mb-2" />
            <p className="text-sm font-medium mb-4">Upload your final project files (.pdf, .ipynb, .xlsx)</p>
            <button className="btn-primary">Upload Submission</button>
          </div>
        </div>
      )}
    </div>
  );
}