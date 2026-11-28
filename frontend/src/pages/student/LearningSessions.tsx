import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { 
  Plus, Calendar, Clock, Video, MessageSquare, X, 
  CheckCircle, AlertCircle, ArrowLeft, Send, Paperclip, Loader2
} from "lucide-react";

// --- SKELETON COMPONENTS ---
const SkeletonSessionCard = () => (
  <div className="card flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-l-4 border-l-gray-200 animate-pulse">
    <div className="w-full md:w-1/2">
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
      
      <div className="flex gap-4">
        <div className="h-3 bg-gray-200 rounded w-32"></div>
        <div className="h-3 bg-gray-200 rounded w-24"></div>
      </div>
    </div>

    <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
      <div className="h-6 bg-gray-200 rounded-full w-24"></div>
      <div className="h-10 bg-gray-200 rounded-lg w-full sm:w-36"></div>
    </div>
  </div>
);

const SkeletonChatBubble = ({ isMe }: { isMe: boolean }) => (
  <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} animate-pulse mb-4`}>
    <div className="h-3 bg-gray-200 rounded w-16 mb-1"></div>
    <div className={`max-w-[75%] p-3 rounded-xl ${isMe ? 'bg-gray-200 rounded-br-none w-48' : 'bg-gray-200 rounded-bl-none w-64'} h-16`}></div>
  </div>
);

export default function LearningSessions() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Views: 'list', 'book', 'workspace'
  const [view, setView] = useState<'list' | 'book' | 'workspace'>('list');
  const [activeSession, setActiveSession] = useState<any>(null);
  
  // Booking Form State
  const [title, setTitle] = useState("");
  const [courseId, setCourseId] = useState("");
  const [reason, setReason] = useState("");
  const [type, setType] = useState("concept");
  const [preferredDate, setPreferredDate] = useState("");
  const [alternativeDate, setAlternativeDate] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchData = () => {
    Promise.all([
      api.get('/sessions/'),
      api.get('/courses/')
    ]).then(([sessionsRes, coursesRes]) => {
      setSessions(sessionsRes.data.results || sessionsRes.data);
      setCourses(coursesRes.data.results || coursesRes.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleBookSession = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const formData = new FormData();
    formData.append("title", title);
    formData.append("course", courseId);
    formData.append("reason", reason);
    formData.append("session_type", type);
    formData.append("preferred_datetime", preferredDate);
    if (alternativeDate) formData.append("alternative_datetime", alternativeDate);
    if (attachment) formData.append("attachment", attachment);

    try {
      await api.post('/sessions/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert("Session requested! Check your notifications for updates.");
      setView('list');
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Failed to book session.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRespondToReschedule = async (sessionId: number, response: 'accept' | 'decline') => {
    try {
      await api.post(`/sessions/${sessionId}/respond/`, { response });
      alert(`You have ${response}ed the new schedule.`);
      fetchData();
    } catch (err) {
      alert("Failed to respond.");
    }
  };

  // --- SKELETON LOADING STATES ---
  if (loading) {
    if (view === 'list') {
      return (
        <div className="max-w-5xl mx-auto pb-12">
          <div className="flex justify-between items-center mb-8 animate-pulse">
            <div>
              <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-96"></div>
            </div>
            <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
          </div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <SkeletonSessionCard key={i} />
            ))}
          </div>
        </div>
      );
    } else if (view === 'book') {
      return (
        <div className="max-w-3xl mx-auto pb-12">
          <div className="h-6 bg-gray-200 rounded w-32 mb-6 animate-pulse"></div>
          <div className="card border-t-4 border-gray-200 p-6 animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
            <div className="space-y-5">
              <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
                <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
              </div>
              <div className="h-24 bg-gray-200 rounded-lg w-full"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
                <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
              </div>
              <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
              <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
            </div>
          </div>
        </div>
      );
    }
  }

  // ==========================================
  // VIEW: WORKSPACE
  // ==========================================
  if (view === 'workspace' && activeSession) {
    return <SessionWorkspace session={activeSession} onBack={() => { setView('list'); fetchData(); }} />;
  }

  // ==========================================
  // VIEW: BOOKING FORM
  // ==========================================
  if (view === 'book') {
    return (
      <div className="max-w-3xl mx-auto pb-12">
        <button onClick={() => setView('list')} className="text-brand-muted flex items-center gap-2 mb-6 hover:text-brand-blue text-sm font-medium">
          <ArrowLeft size={16} /> Back to Sessions
        </button>
        <div className="card border-t-4 border-t-brand-blue">
          <h2 className="text-2xl font-bold text-brand-navy mb-6">Request a Learning Session</h2>
          <form onSubmit={handleBookSession} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-brand-navy mb-1">Session Title</label>
              <input type="text" className="input-field" required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Help with SQL Joins" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Course</label>
                <select className="input-field" required value={courseId} onChange={e => setCourseId(e.target.value)}>
                  <option value="">Select a course...</option>
                  {courses.map((c: any) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Session Type</label>
                <select className="input-field" value={type} onChange={e => setType(e.target.value)}>
                  <option value="concept">Concept Clarification</option>
                  <option value="code_review">Code Review</option>
                  <option value="career">Career Advice</option>
                  <option value="troubleshoot">Troubleshooting</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-brand-navy mb-1">Reason / What do you need help with?</label>
              <textarea className="input-field" rows={4} required value={reason} onChange={e => setReason(e.target.value)} placeholder="Explain your blocker or what you want to achieve..." />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Preferred Date & Time</label>
                <input type="datetime-local" className="input-field" required value={preferredDate} onChange={e => setPreferredDate(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Alternative Date (Optional)</label>
                <input type="datetime-local" className="input-field" value={alternativeDate} onChange={e => setAlternativeDate(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-brand-navy mb-1">Attach a File (Optional)</label>
              <input type="file" onChange={e => setAttachment(e.target.files ? e.target.files[0] : null)} className="input-field py-2 text-sm" />
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3 flex justify-center items-center gap-2">
              {submitting ? <Loader2 className="animate-spin" size={18}/> : <Calendar size={18}/>}
              {submitting ? "Submitting..." : "Submit Request"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW: LIST OF SESSIONS
  // ==========================================
  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-brand-navy mb-2">Learning Sessions</h2>
          <p className="text-brand-muted">Book 1-on-1 time with your instructor to get unblocked.</p>
        </div>
        <button onClick={() => setView('book')} className="btn-primary py-2 px-4 flex items-center gap-2">
          <Plus size={18} /> Request Session
        </button>
      </div>

      <div className="space-y-4">
        {sessions.map((s: any) => (
          <div key={s.id} className="card flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-l-4 border-l-brand-blue">
            <div>
              <h4 className="font-bold text-brand-navy text-lg">{s.title}</h4>
              <p className="text-sm text-brand-muted mb-2">{s.course_title}</p>
              
              <div className="flex flex-wrap gap-4 text-xs font-medium text-brand-text">
                <span className="flex items-center gap-1"><Calendar size={14}/> {new Date(s.preferred_datetime).toLocaleString()}</span>
                {s.proposed_datetime && (
                  <span className="flex items-center gap-1 text-orange-600 font-bold">
                    <Clock size={14}/> Proposed: {new Date(s.proposed_datetime).toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              {/* Status Badge */}
              <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${
                s.status === 'approved' ? 'bg-green-100 text-green-700' :
                s.status === 'declined' ? 'bg-red-100 text-red-700' :
                s.status === 'rescheduled' ? 'bg-orange-100 text-orange-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {s.status.replace('_', ' ')}
              </span>

              {/* Actions */}
              {s.status === 'rescheduled' && (
                <div className="flex gap-2">
                  <button onClick={() => handleRespondToReschedule(s.id, 'accept')} className="btn-primary py-1.5 px-3 text-xs bg-green-500 hover:bg-green-600">Accept</button>
                  <button onClick={() => handleRespondToReschedule(s.id, 'decline')} className="btn-secondary py-1.5 px-3 text-xs text-red-600">Decline</button>
                </div>
              )}

              {s.status !== 'declined' && (
                <button onClick={() => { setActiveSession(s); setView('workspace'); }} className="btn-secondary py-2 px-4 text-sm flex items-center gap-2">
                  <MessageSquare size={16} /> Open Workspace
                </button>
              )}
            </div>
          </div>
        ))}

        {sessions.length === 0 && (
          <div className="card text-center p-12 border-dashed border-2 text-brand-muted">
            You have not requested any learning sessions yet.
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// SESSION WORKSPACE COMPONENT
// ==========================================
function SessionWorkspace({ session, onBack }: { session: any, onBack: () => void }) {
  const [currentSession, setCurrentSession] = useState<any>(session);
  const [messages, setMessages] = useState<any[]>(session.messages || []);
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const token = localStorage.getItem('access_token');
  const currentUsername = token ? JSON.parse(atob(token.split('.')[1])).username : "";

  // Fetch both session details AND messages
  const fetchData = () => {
    Promise.all([
      api.get(`/session-messages/?session=${session.id}`),
      api.get(`/sessions/${session.id}/`)
    ]).then(([msgsRes, sessRes]) => {
      setMessages(msgsRes.data.results || msgsRes.data);
      setCurrentSession(sessRes.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 4000);
    return () => clearInterval(interval);
  }, [session.id]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !file) return;

    setSending(true);
    const formData = new FormData();
    formData.append("session", session.id.toString());
    if (content) formData.append("content", content);
    if (file) formData.append("file", file);

    try {
      await api.post('/session-messages/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setContent("");
      setFile(null);
      fetchData();
    } catch (err) {
      alert("Failed to send message.");
    } finally {
      setSending(false);
    }
  };

  // --- WORKSPACE SKELETON ---
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
        <div className="bg-gray-200 rounded-t-2xl p-4 flex justify-between items-center shadow-md animate-pulse">
          <div>
            <div className="h-4 bg-gray-300 rounded w-24 mb-2"></div>
            <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
            <div className="h-3 bg-gray-300 rounded w-32"></div>
          </div>
          <div className="h-8 bg-gray-300 rounded w-32"></div>
        </div>
        <div className="flex-1 bg-gray-50 border-x border-gray-200 overflow-y-auto p-6 space-y-4">
          <SkeletonChatBubble isMe={false} />
          <SkeletonChatBubble isMe={true} />
          <SkeletonChatBubble isMe={false} />
          <SkeletonChatBubble isMe={true} />
        </div>
        <div className="bg-white p-4 rounded-b-2xl border border-gray-200 flex gap-2 animate-pulse">
          <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
          <div className="flex-1 h-12 bg-gray-200 rounded-lg"></div>
          <div className="w-24 h-12 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="bg-brand-navy rounded-t-2xl p-4 flex justify-between items-center text-white shadow-md">
        <div>
          <button onClick={onBack} className="text-brand-pale text-xs flex items-center gap-1 mb-1 hover:text-white">
            <ArrowLeft size={12}/> Back to Sessions
          </button>
          <h3 className="font-bold text-lg">{currentSession.title}</h3>
          <p className="text-xs text-brand-pale">{currentSession.course_title}</p>
        </div>
        
        <div className="text-right">
          {currentSession.status === 'approved' && currentSession.meeting_link && (
            <a href={currentSession.meeting_link} target="_blank" rel="noreferrer" className="btn-primary bg-green-500 hover:bg-green-600 py-1.5 px-4 text-xs flex items-center gap-2">
              <Video size={14}/> Join Google Meet
            </a>
          )}
          {currentSession.status === 'approved' && !currentSession.meeting_link && (
            <span className="text-xs text-orange-300 font-bold bg-orange-500/20 px-2 py-1 rounded">Waiting for Meet link...</span>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-gray-50 border-x border-brand-border overflow-y-auto p-6 space-y-4">
        {messages.map((msg: any) => {
          const isMe = msg.sender_name === currentUsername;
          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              <span className="text-[10px] font-bold text-gray-500 mb-1">{msg.sender_name}</span>
              <div className={`max-w-[75%] p-3 rounded-xl text-sm ${isMe ? 'bg-brand-blue text-white rounded-br-none' : 'bg-white border border-gray-200 text-brand-navy rounded-bl-none'}`}>
                <p className="whitespace-pre-wrap">{msg.content}</p>
                {msg.file_url && (
                  <a href={msg.file_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 mt-2 text-xs underline font-bold bg-black/10 p-1.5 rounded w-fit">
                    <Paperclip size={12}/> Download Attachment
                  </a>
                )}
                <p className={`text-[9px] mt-1 ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                  {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input Area */}
      {currentSession.status !== 'declined' && (
        <form onSubmit={handleSend} className="bg-white p-4 rounded-b-2xl border border-brand-border flex gap-2">
          <label className="p-3 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200">
            <Paperclip size={20} className="text-brand-navy"/>
            <input type="file" className="hidden" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} />
          </label>
          <input 
            type="text" 
            className="flex-1 input-field py-3 bg-gray-50 border-0" 
            placeholder="Type your message..." 
            value={content} 
            onChange={e => setContent(e.target.value)} 
          />
          <button type="submit" disabled={sending} className="btn-primary px-6 flex items-center gap-2">
            <Send size={18}/> Send
          </button>
        </form>
      )}
    </div>
  );
}