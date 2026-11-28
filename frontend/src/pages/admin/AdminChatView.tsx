import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/api";
import { ArrowLeft, Send, User, MessageSquare, Clock, ShieldCheck } from "lucide-react";

export default function AdminChatView() {
  const { studentId } = useParams();
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [studentName, setStudentName] = useState("Student");
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  const token = localStorage.getItem('access_token');
  const currentUsername = token ? JSON.parse(atob(token.split('.')[1])).username : "";

  const fetchMessages = () => {
    api.get('/messages/')
      .then(res => {
        const data = res.data.results ? res.data.results : res.data;
        
        // Filter messages that are between this student and the admin
        const filtered = data.filter((msg: any) => 
          msg.sender.toString() === studentId || msg.receiver.toString() === studentId
        );
        
        setMessages(filtered);
        
        // Set student name from the first message
        if (filtered.length > 0) {
          const first = filtered[0];
          setStudentName(first.sender.toString() === studentId ? first.sender_name : first.receiver_name);
        }
        
        setLoading(false);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [studentId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await api.post('/messages/', { 
        content: newMessage,
        receiver_id: Number(studentId)
      });
      setNewMessage("");
      fetchMessages();
    } catch (err) {
      alert("Failed to send. Please try again.");
    }
  };

  if (loading) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading chat...</div>;

  return (
    <div className="fade-in max-w-[1000px] mx-auto h-[calc(100vh-8rem)] flex flex-col">
      
      {/* CHAT CONTAINER */}
      <div className="flex-1 bg-white border border-brand-border rounded-2xl shadow-sm flex flex-col overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-brand-navy p-4 flex items-center justify-between z-10 shadow-md">
          <div className="flex items-center gap-4">
            <Link to="/app/faraday-secure-domain/messages" className="text-white hover:bg-white/10 p-2 rounded-lg transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold uppercase shadow-inner border border-white/20">
              {studentName.charAt(0)}
            </div>
            <div>
              <h2 className="text-white font-bold text-lg leading-tight flex items-center gap-2">
                {studentName}
                <ShieldCheck size={14} className="text-cyan-400" title="Verified Student" />
              </h2>
              <p className="text-brand-pale text-[10px] uppercase tracking-wider font-bold">Student Directory</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-brand-pale text-xs bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
            <Clock size={12}/> Replies sync every 3s
          </div>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50 relative custom-scrollbar">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none"></div>

          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center relative z-10">
              <div className="w-16 h-16 bg-brand-pale rounded-full flex items-center justify-center mb-3">
                <MessageSquare size={24} className="text-brand-blue" />
              </div>
              <h3 className="text-brand-navy font-bold mb-1">No messages yet</h3>
              <p className="text-brand-muted text-xs max-w-xs">Send a message to {studentName} to start the conversation.</p>
            </div>
          )}
          
          {messages.map((msg: any) => {
            const isMe = msg.sender_name === currentUsername;
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} relative z-10`}>
                {/* Sender Name (only for received) */}
                {!isMe && (
                  <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1 ml-1">{msg.sender_name}</span>
                )}
                
                <div className={`max-w-[75%] md:max-w-[65%] p-4 rounded-2xl text-sm shadow-sm relative ${
                  isMe 
                    ? 'bg-brand-blue text-white rounded-br-none' 
                    : 'bg-white text-brand-navy border border-brand-border rounded-bl-none'
                }`}>
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  <p className={`text-[9px] mt-2 font-medium ${isMe ? 'text-blue-200 text-right' : 'text-gray-400 text-left'}`}>
                    {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            )
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-brand-border relative z-10">
          <form onSubmit={handleSend} className="flex gap-3">
            <input 
              type="text" 
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              placeholder={`Reply to ${studentName}...`}
              className="flex-1 bg-gray-50 border border-brand-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all shadow-sm"
            />
            <button 
              type="submit" 
              disabled={!newMessage.trim()}
              className="bg-brand-blue text-white px-6 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={16} /> <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}