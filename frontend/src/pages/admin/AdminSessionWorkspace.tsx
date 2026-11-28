import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { 
  ArrowLeft, Send, Paperclip, Video, Calendar, 
  Clock, User, MessageSquare 
} from "lucide-react";

export default function AdminSessionWorkspace() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const token = localStorage.getItem('access_token');
  const currentUsername = token ? JSON.parse(atob(token.split('.')[1])).username : "";

  const fetchSession = () => {
    api.get(`/sessions/${id}/`)
      .then(res => {
        setSession(res.data);
        setMessages(res.data.messages || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchSession();
    // Poll for new messages every 4 seconds
    const interval = setInterval(fetchSession, 4000);
    return () => clearInterval(interval);
  }, [id]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !file) return;

    setSending(true);
    const formData = new FormData();
    formData.append("session", id!);
    if (content) formData.append("content", content);
    if (file) formData.append("file", file);

    try {
      await api.post('/session-messages/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setContent("");
      setFile(null);
      fetchSession();
    } catch (err) {
      alert("Failed to send message.");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse">Loading workspace...</div>;
  if (!session) return <div className="p-8 text-center text-red-500">Session not found.</div>;

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      
      {/* Header */}
      <div className="bg-brand-navy rounded-t-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-white shadow-md">
        <div>
          <button onClick={() => navigate(-1)} className="text-brand-pale text-xs flex items-center gap-1 mb-2 hover:text-white transition-colors">
            <ArrowLeft size={14}/> Back to Sessions
          </button>
          <h2 className="font-bold text-xl flex items-center gap-2">
            {session.title}
          </h2>
          <p className="text-sm text-brand-pale mt-1 flex items-center gap-4">
            <span className="flex items-center gap-1"><User size={14}/> Student: {session.student_name}</span>
            <span className="flex items-center gap-1"><Calendar size={14}/> {new Date(session.preferred_datetime).toLocaleString()}</span>
          </p>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          {session.meeting_link && (
            <a href={session.meeting_link} target="_blank" rel="noreferrer" className="btn-primary bg-green-500 hover:bg-green-600 py-2 px-4 text-xs flex items-center gap-2">
              <Video size={16}/> Join Google Meet
            </a>
          )}
          <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-white/20">
            Status: {session.status}
          </span>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-gray-50 border-x border-brand-border overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-brand-muted py-10">
            <MessageSquare size={40} className="mx-auto mb-3 text-gray-300" />
            <p>No messages yet. Start the conversation below.</p>
          </div>
        )}

        {messages.map((msg: any) => {
          const isMe = msg.sender_name === currentUsername;
          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              <span className="text-[10px] font-bold text-gray-500 mb-1">{msg.sender_name}</span>
              <div className={`max-w-[75%] p-3 rounded-xl text-sm ${
                isMe 
                  ? 'bg-brand-blue text-white rounded-br-none shadow-md' 
                  : 'bg-white border border-gray-200 text-brand-navy rounded-bl-none shadow-sm'
              }`}>
                <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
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
      <form onSubmit={handleSend} className="bg-white p-4 rounded-b-2xl border border-brand-border flex gap-2">
        <label className="p-3 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
          <Paperclip size={20} className="text-brand-navy"/>
          <input type="file" className="hidden" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} />
        </label>
        <input 
          type="text" 
          className="flex-1 input-field py-3 bg-gray-50 border-0" 
          placeholder="Type your message to the student..." 
          value={content} 
          onChange={e => setContent(e.target.value)} 
        />
        <button type="submit" disabled={sending} className="btn-primary px-6 flex items-center gap-2 shadow-md">
          <Send size={18}/> Send
        </button>
      </form>
    </div>
  );
}