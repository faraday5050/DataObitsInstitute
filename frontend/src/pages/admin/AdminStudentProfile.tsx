import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/api";
import {
  ArrowLeft, Mail, Calendar, BookOpen, Activity,
  CheckCircle, AlertCircle, Lock, Trash2, ShieldOff, ShieldCheck
} from "lucide-react";

export default function AdminStudentProfile() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState(false);

  const fetchProfile = () => {
    api.get(`/auth/admin/students/${id}/profile/`)
      .then(res => {
        console.log("=== PROFILE DATA FETCHED ===");
        console.log("Enrollments array:", res.data.enrollments);
        setData(res.data);
      })
      .catch(err => {
        console.error("Profile Error:", err);
        setError(true);
      });
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  // FREEZE / UNFREEZE - Toggles is_paid, keeps enrollment intact
  const handleFreezeToggle = async (enrollmentId: any, currentStatus: any) => {
    // FORCE both to proper types — the source of the bug
    const numericId = Number(enrollmentId);
    const isCurrentlyPaid = currentStatus === true || currentStatus === "true";

    console.log("=== FREEZE CLICKED ===");
    console.log("Enrollment ID (raw):", enrollmentId, "→ numeric:", numericId);
    console.log("Current Status (raw):", currentStatus, "→ boolean:", isCurrentlyPaid);
    console.log("Sending payload:", { is_paid: !isCurrentlyPaid });

    if (isNaN(numericId)) {
      alert("Error: Enrollment ID is invalid. Refresh the page and try again.");
      return;
    }

    const action = isCurrentlyPaid ? "FREEZE (lock out)" : "GRANT (unlock)";
    if (!window.confirm(`Are you sure you want to ${action}? All progress will be preserved.`)) return;

    try {
      const res = await api.patch(`/enrollments/${numericId}/`, { is_paid: !isCurrentlyPaid });
      console.log("=== PATCH SUCCESS ===", res.data);
      fetchProfile();
    } catch (err: any) {
      console.log("=== PATCH FAILED ===");
      console.log("Status:", err.response?.status, "Data:", err.response?.data);
      alert(`Failed: ${err.response?.status} — ${JSON.stringify(err.response?.data)}`);
    }
  };

  // REMOVE - Deletes the enrollment entirely
  const handleRevoke = async (enrollmentId: any) => {
    if (!window.confirm("⚠️ DANGER: This will DELETE the enrollment record entirely. The student will lose ALL progress and must re-enroll from scratch. Use Freeze instead for payment glitches. Proceed?")) return;

    try {
      await api.delete(`/enrollments/${Number(enrollmentId)}/`);
      alert("Enrollment revoked.");
      fetchProfile();
    } catch (err) {
      alert("Failed to revoke enrollment.");
    }
  };

  if (error) {
    return (
      <div className="p-8 text-center text-red-500 flex flex-col items-center gap-4">
        <AlertCircle size={48} />
        <h2 className="text-xl font-bold">Failed to load student profile</h2>
        <Link to="/app/faraday-secure-domain/students" className="btn-secondary mt-4">Back to Students</Link>
      </div>
    );
  }

  if (!data) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading profile...</div>;

  return (
    <div className="max-w-5xl mx-auto fade-in pb-12">
      <Link to="/app/faraday-secure-domain/students" className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
        <ArrowLeft size={16} /> Back to Student Directory
      </Link>

      {/* Header */}
      <div className="card flex flex-col md:flex-row justify-between items-start md:items-center mb-6 bg-brand-navy text-white gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1 text-white">
            {data.student.full_name || data.student.username}
          </h1>
          <p className="flex items-center gap-2 text-sm text-brand-pale">
            <span className="font-mono">@{data.student.username}</span>
          </p>
          <p className="flex items-center gap-2 text-sm text-brand-pale mt-1">
            <Mail size={14}/> {data.student.email}
          </p>
        </div>
        <div className="md:text-right">
          <p className="text-sm text-brand-pale flex items-center gap-2 md:justify-end">
            <Calendar size={14}/> Joined {new Date(data.student.date_joined).toLocaleDateString()}
          </p>
          <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold ${data.student.is_active ? 'bg-green-500' : 'bg-red-500'}`}>
            {data.student.is_active ? "Active Account" : "Inactive"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 space-y-6">

          {/* Enrollments & Access Control */}
          <div className="card">
            <h3 className="text-lg font-bold text-brand-navy mb-1 flex items-center gap-2">
              <BookOpen size={18}/> Enrolled Courses
            </h3>
            <p className="text-xs text-brand-muted mb-4">
              <strong className="text-green-600">Freeze</strong> = temporarily revoke access (keeps progress).
              <strong className="text-red-600 ml-2">Revoke</strong> = permanently delete enrollment.
            </p>

            <div className="space-y-3">
              {data.enrollments?.map((enr: any) => {
                // STRICT BOOLEAN — handles undefined, null, "true", 1, etc.
                const isPaid = enr.is_paid === true || enr.is_paid === "true" || enr.is_paid === 1;

                return (
                  <Link to={`/app/faraday-secure-domain/students/${id}/course/${enr.course_id}`} key={enr.id} className="border border-brand-border p-4 rounded-xl hover:border-brand-blue transition-colors block">
                    <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
                      <div>
                        <h4 className="font-bold text-brand-navy text-sm mb-1">{enr.course_title}</h4>
                        <p className="text-xs text-brand-muted">Enrolled: {new Date(enr.enrolled_at).toLocaleDateString()}</p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        {/* FREEZE / GRANT BUTTON */}
                        <button
                          onClick={(e) => { e.preventDefault(); handleFreezeToggle(enr.id, isPaid); }}
                          className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                            isPaid
                              ? 'bg-green-100 text-green-700 border border-green-300 hover:bg-green-200'
                              : 'bg-red-100 text-red-700 border border-red-300 hover:bg-red-200'
                          }`}
                          title={isPaid ? "Freeze access (toggle off)" : "Grant access (toggle on)"}
                        >
                          {isPaid ? <ShieldCheck size={14}/> : <ShieldOff size={14}/>}
                          {isPaid ? "Active — Click to Freeze" : "Frozen — Click to Grant"}
                        </button>

                        {/* REVOKE BUTTON (destructive) */}
                        <button
                          onClick={(e) => { e.preventDefault(); handleRevoke(enr.id); }}
                          className="px-3 py-2 rounded-lg text-xs font-bold border border-gray-300 bg-white text-gray-500 hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-colors flex items-center justify-center gap-1.5"
                          title="Delete enrollment permanently"
                        >
                          <Trash2 size={14}/> Revoke
                        </button>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded ${
                        isPaid
                          ? 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-700'
                      }`}>
                        {isPaid ? "✅ Access: PAID" : "🔒 Access: FROZEN"}
                      </span>
                    </div>
                  </Link>
                );
              })}
              {(!data.enrollments || data.enrollments.length === 0) && (
                <p className="text-sm text-brand-muted py-4 text-center">Not enrolled in any courses yet.</p>
              )}
            </div>
          </div>

          {/* Assessment Scores */}
          <div className="card">
            <h3 className="text-lg font-bold text-brand-navy mb-4 flex items-center gap-2"><CheckCircle size={18}/> Recent Assessment Scores</h3>
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-brand-border">
                <tr><th className="p-3">Assessment</th><th className="p-3">Score</th><th className="p-3">Status</th></tr>
              </thead>
              <tbody>
                {data.assessments?.map((a: any, i: number) => (
                  <tr key={i} className="border-b border-brand-border last:border-0 hover:bg-gray-50">
                    <td className="p-3 font-medium text-brand-navy">{a.assessment_title}</td>
                    <td className="p-3">{a.score}%</td>
                    <td className="p-3">
                      <span className={a.passed ? "text-green-600 font-bold" : "text-red-500 font-bold"}>
                        {a.passed ? "Passed" : "Failed"}
                      </span>
                    </td>
                  </tr>
                ))}
                {(!data.assessments || data.assessments.length === 0) && (
                  <tr><td colSpan={3} className="p-4 text-center text-brand-muted">No assessments taken yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold text-brand-navy mb-4 flex items-center gap-2"><Activity size={18}/> Recent Activity</h3>
            <ul className="space-y-4">
              {data.recent_activity?.map((act: any) => (
                <li key={act.id} className="border-l-2 border-brand-blue pl-3">
                  <p className="text-sm font-medium text-brand-navy">{act.action}</p>
                  <p className="text-xs text-brand-muted mt-1">{new Date(act.created_at).toLocaleString()}</p>
                </li>
              ))}
              {(!data.recent_activity || data.recent_activity.length === 0) && (
                <p className="text-sm text-brand-muted">No recent activity logged.</p>
              )}
            </ul>
          </div>

          {/* Legend */}
          <div className="card bg-blue-50/50 border border-blue-100">
            <h4 className="font-bold text-brand-navy mb-3 text-sm">Access Control Legend</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex gap-2">
                <ShieldCheck size={16} className="text-green-600 flex-shrink-0 mt-0.5"/>
                <div>
                  <p className="font-bold text-brand-navy">Active (Paid)</p>
                  <p className="text-brand-muted">Student has full access to all lessons.</p>
                </div>
              </li>
              <li className="flex gap-2">
                <ShieldOff size={16} className="text-red-600 flex-shrink-0 mt-0.5"/>
                <div>
                  <p className="font-bold text-brand-navy">Frozen</p>
                  <p className="text-brand-muted">Access temporarily revoked. Progress is preserved. Use for payment glitches.</p>
                </div>
              </li>
              <li className="flex gap-2">
                <Trash2 size={16} className="text-gray-500 flex-shrink-0 mt-0.5"/>
                <div>
                  <p className="font-bold text-brand-navy">Revoked (Deleted)</p>
                  <p className="text-brand-muted">Enrollment removed entirely. Student must re-enroll to regain access.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
