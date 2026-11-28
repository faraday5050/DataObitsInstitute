import { useEffect, useState } from "react";
import api from "../../lib/api";
import { 
  Calendar, Clock, Video, CheckCircle, XCircle, 
  MessageSquare, X, Save, Loader2, ArrowLeft, Paperclip
} from "lucide-react";

export default function AdminSessions() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [activeSession, setActiveSession] = useState<any>(null);
  const [actionType, setActionType] = useState<'approve' | 'decline' | 'reschedule' | 'link' | null>(null);
  
  // Form State
  const [proposedDate, setProposedDate] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchSessions = () => {
    api.get('/sessions/')
      .then(res => {
        setSessions(res.data.results || res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchSessions();
    const interval = setInterval(fetchSessions, 5000); // Poll every 5s
    return () => clearInterval(interval);
  }, []);

  const openModal = (session: any, type: 'approve' | 'decline' | 'reschedule' | 'link') => {
    setActiveSession(session);
    setActionType(type);
    setProposedDate(session.proposed_datetime ? session.proposed_datetime.slice(0, 16) : "");
    setAdminNotes(session.admin_notes || "");
    setMeetingLink(session.meeting_link || "");
  };

  const handleManageSession = async () => {
    if (!activeSession || !actionType) return;
    setSaving(true);

    const payload: any = { action: actionType };
    if (actionType === 'approve' || actionType === 'decline' || actionType === 'reschedule') {
      payload.admin_notes = adminNotes;
    }
    if (actionType === 'approve' || actionType === 'link') {
      if (!meetingLink.trim()) {
        setSaving(false);
        return alert("Please provide a Google Meet link.");
      }
      payload.meeting_link = meetingLink;
    }
    if (actionType === 'reschedule') {
      if (!proposedDate) {
        setSaving(false);
        return alert("Please select a proposed date and time.");
      }
      payload.proposed_datetime = new Date(proposedDate).toISOString();
    }

    try {
      await api.patch(`/sessions/${activeSession.id}/manage_session/`, payload);
      alert("Session updated successfully!");
      setActiveSession(null);
      setActionType(null);
      fetchSessions();
    } catch (err) {
      console.error(err);
      alert("Failed to update session.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse">Loading sessions...</div>;

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Learning Session Requests</h2>
        <p className="text-brand-muted">Review, schedule, and manage 1-on-1 mentorship sessions with students.</p>
      </div>

      <div className="space-y-4">
        {sessions.map((s: any) => (
          <div key={s.id} className="card p-5 border-l-4 border-l-brand-blue flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h4 className="font-bold text-brand-navy text-lg">{s.title}</h4>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                  s.status === 'approved' ? 'bg-green-100 text-green-700' :
                  s.status === 'declined' ? 'bg-red-100 text-red-700' :
                  s.status === 'rescheduled' ? 'bg-orange-100 text-orange-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {s.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-sm text-brand-muted mb-2">
                Student: <strong>{s.student_name}</strong> • Course: {s.course_title || "N/A"}
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-brand-text mb-3">
                <span className="flex items-center gap-1"><Calendar size={14}/> Preferred: {new Date(s.preferred_datetime).toLocaleString()}</span>
                {s.proposed_datetime && (
                  <span className="flex items-center gap-1 text-orange-600 font-bold">
                    <Clock size={14}/> Proposed: {new Date(s.proposed_datetime).toLocaleString()}
                  </span>
                )}
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700">
                <p className="font-bold text-xs uppercase text-gray-500 mb-1">Student Reason:</p>
                {s.reason}
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full md:w-48">
              {s.status === 'pending' && (
                <>
                  <button onClick={() => openModal(s, 'approve')} className="btn-primary py-1.5 px-3 text-xs flex items-center justify-center gap-1"><CheckCircle size={14}/> Approve & Send Link</button>
                  <button onClick={() => openModal(s, 'reschedule')} className="btn-secondary py-1.5 px-3 text-xs flex items-center justify-center gap-1"><Clock size={14}/> Reschedule</button>
                  <button onClick={() => openModal(s, 'decline')} className="btn-secondary py-1.5 px-3 text-xs text-red-600 flex items-center justify-center gap-1"><XCircle size={14}/> Decline</button>
                </>
              )}
              {s.status === 'rescheduled' && (
                <p className="text-xs text-center text-orange-600 font-bold bg-orange-50 p-2 rounded">Waiting for student response...</p>
              )}
              {s.status === 'approved' && (
                <>
                  {!s.meeting_link ? (
                    <button onClick={() => openModal(s, 'link')} className="btn-primary py-1.5 px-3 text-xs flex items-center justify-center gap-1"><Video size={14}/> Add Meet Link</button>
                  ) : (
                    <a href={s.meeting_link} target="_blank" rel="noreferrer" className="btn-secondary py-1.5 px-3 text-xs text-center text-green-600 font-bold">Link Sent</a>
                  )}
                  <button onClick={() => window.location.href = `/app/faraday-secure-domain/sessions/${s.id}/workspace`} className="btn-secondary py-1.5 px-3 text-xs flex items-center justify-center gap-1"><MessageSquare size={14}/> Open Workspace</button>
                </>
              )}
            </div>
          </div>
        ))}
        {sessions.length === 0 && (
          <div className="card text-center p-12 border-dashed border-2 text-brand-muted">
            No session requests yet.
          </div>
        )}
      </div>

      {/* ACTION MODAL */}
      {activeSession && actionType && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button onClick={() => { setActiveSession(null); setActionType(null); }} className="absolute top-4 right-4 text-gray-400 hover:text-red-500">
              <X size={20}/>
            </button>
            
            <h3 className="text-xl font-bold text-brand-navy mb-4 capitalize">{actionType} Session</h3>
            
            <div className="space-y-4">
              {actionType === 'reschedule' && (
                <div>
                  <label className="block text-sm font-bold text-brand-navy mb-1">Propose New Date & Time</label>
                  <input type="datetime-local" className="input-field" value={proposedDate} onChange={e => setProposedDate(e.target.value)} />
                </div>
              )}
              
              {(actionType === 'approve' || actionType === 'link') && (
                <div>
                  <label className="block text-sm font-bold text-brand-navy mb-1">Google Meet Link</label>
                  <input type="url" className="input-field" placeholder="https://meet.google.com/..." value={meetingLink} onChange={e => setMeetingLink(e.target.value)} />
                  <p className="text-[10px] text-brand-muted mt-1">Create the meeting in Google Meet and paste the link here.</p>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Notes to Student (Optional)</label>
                <textarea className="input-field" rows={3} value={adminNotes} onChange={e => setAdminNotes(e.target.value)} placeholder="e.g. Looking forward to our session! Bring your dataset..." />
              </div>

              <button onClick={handleManageSession} disabled={saving} className="btn-primary w-full py-3 flex justify-center items-center gap-2">
                {saving ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>}
                {saving ? "Saving..." : "Confirm & Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}