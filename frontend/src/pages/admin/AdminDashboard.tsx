import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { Activity, Users, BookOpen, Layers, ArrowRight, ShieldCheck } from "lucide-react";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/faraday-secure-domain/analytics/')
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading Dashboard...</div>;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-brand-navy">Admin Overview</h2>
        <p className="text-brand-muted mt-1">Monitor your academy's performance and student activity.</p>
      </div>

      {/* 4 STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card flex items-center gap-4 border-l-4 border-l-brand-blue p-4">
          <div className="p-3 bg-brand-pale rounded-full text-brand-blue"><Users size={20} /></div>
          <div>
            <h3 className="text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Total Students</h3>
            <p className="text-2xl font-bold text-brand-navy">{data?.stats.total_students || 0}</p>
          </div>
        </div>
        
        <div className="card flex items-center gap-4 border-l-4 border-l-green-500 p-4">
          <div className="p-3 bg-green-50 rounded-full text-green-600"><Activity size={20} /></div>
          <div>
            <h3 className="text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Active (7 Days)</h3>
            <p className="text-2xl font-bold text-brand-navy">{data?.stats.active_students || 0}</p>
          </div>
        </div>

        <div className="card flex items-center gap-4 border-l-4 border-l-purple-500 p-4">
          <div className="p-3 bg-purple-50 rounded-full text-purple-600"><BookOpen size={20} /></div>
          <div>
            <h3 className="text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Total Courses</h3>
            <p className="text-2xl font-bold text-brand-navy">{data?.stats.total_courses || 0}</p>
          </div>
        </div>

        <div className="card flex items-center gap-4 border-l-4 border-l-orange-500 p-4">
          <div className="p-3 bg-orange-50 rounded-full text-orange-600"><Layers size={20} /></div>
          <div>
            <h3 className="text-xs text-brand-muted mb-1 font-semibold uppercase tracking-wide">Total Lessons</h3>
            <p className="text-2xl font-bold text-brand-navy">{data?.stats.total_lessons || 0}</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: Activity Feed */}
        <div className="lg:col-span-2">
          <div className="card h-full">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-brand-navy">
              <Activity size={20} className="text-brand-blue"/> Recent Student Activity
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-brand-border">
                  <tr>
                    <th className="p-3 font-semibold text-brand-navy">Student</th>
                    <th className="p-3 font-semibold text-brand-navy">Action</th>
                    <th className="p-3 font-semibold text-brand-navy text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {data?.recent_activity.map((act: any) => (
                    <tr key={act.id} className="hover:bg-gray-50">
                      <td className="p-3 font-medium text-brand-navy">{act.student_name}</td>
                      <td className="p-3 text-brand-text">{act.action}</td>
                      <td className="p-3 text-brand-muted text-right whitespace-nowrap">
                        {new Date(act.created_at).toLocaleDateString()} at {new Date(act.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                    </tr>
                  ))}
                  {data?.recent_activity.length === 0 && (
                    <tr><td colSpan={3} className="p-8 text-center text-brand-muted">No activity recorded yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT: Quick Actions */}
        <div className="space-y-4">
          <div className="card bg-brand-navy text-white">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <ShieldCheck size={20} className="text-brand-blue"/> Quick Actions
            </h3>
            <div className="space-y-3">
              <Link to="/app/faraday-secure-domain/courses" className="flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors group">
                <span className="font-medium">Manage Courses</span>
                <ArrowRight size={16} className="text-brand-pale group-hover:text-white transition-colors" />
              </Link>
              <Link to="/app/faraday-secure-domain/students" className="flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors group">
                <span className="font-medium">View Students</span>
                <ArrowRight size={16} className="text-brand-pale group-hover:text-white transition-colors" />
              </Link>
              <Link to="/app/faraday-secure-domain/messages" className="flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors group">
                <span className="font-medium">Reply to Messages</span>
                <ArrowRight size={16} className="text-brand-pale group-hover:text-white transition-colors" />
              </Link>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}