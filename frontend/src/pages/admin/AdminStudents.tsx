import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { Search, Users, BookOpen, Activity, CheckCircle } from "lucide-react";

export default function AdminStudents() {
  const [stats, setStats] = useState<any>({});
  const [students, setStudents] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get('/auth/admin/students/dashboard_stats/').then(res => setStats(res.data));
    api.get('/auth/admin/students/').then(res => setStudents(res.data));
  }, []);

  const filteredStudents = students.filter(s =>
    (s.full_name || "").toLowerCase().includes(search.toLowerCase()) ||
    s.username.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy">Student Management</h2>
          <p className="text-sm text-brand-muted mt-1">Monitor student progress and manage accounts.</p>
        </div>
        <a href="http://127.0.0.1:8000/api/auth/admin/students/export_csv/" className="btn-secondary">
           Export CSV
        </a>
      </div>

      {/* 1. Overview Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="card border-l-4 border-l-brand-blue">
          <div className="flex items-center gap-3 mb-2 text-brand-muted"><Users size={18}/> Total Students</div>
          <p className="text-3xl font-bold text-brand-navy">{stats.total_students || 0}</p>
        </div>
        <div className="card border-l-4 border-l-green-500">
          <div className="flex items-center gap-3 mb-2 text-brand-muted"><Activity size={18}/> Active Students</div>
          <p className="text-3xl font-bold text-brand-navy">{stats.active_students || 0}</p>
        </div>
        <div className="card border-l-4 border-l-purple-500">
          <div className="flex items-center gap-3 mb-2 text-brand-muted"><BookOpen size={18}/> Enrolments</div>
          <p className="text-3xl font-bold text-brand-navy">{stats.total_enrollments || 0}</p>
        </div>
        <div className="card border-l-4 border-l-orange-500">
          <div className="flex items-center gap-3 mb-2 text-brand-muted"><CheckCircle size={18}/> Lessons Done</div>
          <p className="text-3xl font-bold text-brand-navy">{stats.completed_lessons || 0}</p>
        </div>
      </div>

      {/* 2. All Students Table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-brand-border flex justify-between items-center bg-brand-pale">
          <h3 className="font-bold text-brand-navy">All Students</h3>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-brand-muted" size={16} />
            <input
              type="text"
              placeholder="Search students..."
              className="input-field pl-9 w-64"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 text-brand-navy border-b border-brand-border">
            <tr>
              <th className="p-4 font-semibold">Full Name</th>
              <th className="p-4 font-semibold">Username</th>
              <th className="p-4 font-semibold">Email</th>
              <th className="p-4 font-semibold">Registered</th>
              <th className="p-4 font-semibold text-center">Enrolments</th>
              <th className="p-4 font-semibold text-center">Completed</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {filteredStudents.map((s: any) => (
              <tr key={s.id} className="hover:bg-brand-pale/50 transition-colors">
                <td className="p-4 font-medium text-brand-navy">{s.full_name || "—"}</td>
                <td className="p-4 text-brand-navy">{s.username}</td>
                <td className="p-4 text-brand-muted">{s.email}</td>
                <td className="p-4 text-brand-muted">{new Date(s.date_joined).toLocaleDateString()}</td>
                <td className="p-4 text-center font-medium">{s.enrolled_count}</td>
                <td className="p-4 text-center font-medium">{s.completed_lessons}</td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                    {s.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <Link to={`/app/faraday-secure-domain/students/${s.id}`} className="text-brand-blue font-medium hover:underline">
                    View Profile
                  </Link>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr><td colSpan={8} className="p-8 text-center text-brand-muted">No students found matching your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
