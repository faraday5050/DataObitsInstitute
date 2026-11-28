import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import { Send, Shield, AlertCircle, MessageSquare, Clock } from "lucide-react";

export default function Messages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('access_token');
  const currentUsername = token ? JSON.parse(atob(token.split('.')[1])).username : "";

  useEffect(() => {
    api.get('/auth/me/').then(res => {
      if (res.data.role === 'owner' || res.data.role === 'instructor' || res.data.is_staff) {
        setIsAdmin(true);
      }
    });
  }, []);

  const fetchMessages = () => {
    api.get('/messages/')
      .then(res => {
        const data = res.data.results ? res.data.results : res.data;
        setMessages(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await api.post('/messages/', { content: newMessage });
      setNewMessage("");
      fetchMessages();
    } catch (err: any) {
      alert(err.response?.data?.error || "Failed to send message.");
    }
  };

  if (loading) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading messages...</div>;

  return (
    <div className="fade-in max-w-[1000px] mx-auto pb-12 h-[calc(100vh-120px)] flex flex-col">
      
      {/* HERO HEADER (Compact) */}
      <div className="relative mb-6 rounded-2xl overflow-hidden bg-brand-navy border border-brand-blue/30 shadow-[0_0_30px_rgba(48,72,245,0.15)] p-6 flex justify-between items-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-brand-blue to-cyan-400 rounded-xl flex items-center justify-center text-white shadow-[0_0_15px_rgba(48,72,245,0.5)]">
             <Shield size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white leading-tight">Institute Support</h1>
            <p className="text-brand-pale text-xs mt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Online & Ready to Help
            </p>
          </div>
        </div>
        
        <div className="hidden md:block relative z-10">
          <div className="bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur-md flex items-center gap-1.5">
            <Clock size={12} className="text-cyan-300"/> Avg. Response: &lt; 2 hrs
          </div>
        </div>
      </div>

      {/* ADMIN WARNING BANNER */}
      {isAdmin && (
        <div className="mb-4 bg-orange-50 border border-orange-200 p-3 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2 text-orange-800 text-xs font-bold">
            <AlertCircle size={16} />
            You are viewing this as an Admin. To reply to specific students, use the Admin Inbox.
          </div>
          <button onClick={() => navigate('/app/faraday-secure-domain/messages')} className="bg-orange-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:bg-orange-600 transition-colors">
            Go to Admin Inbox
          </button>
        </div>
      )}

      {/* CHAT CONTAINER */}
      <div className="flex-1 bg-white border border-brand-border rounded-2xl shadow-sm flex flex-col overflow-hidden relative">
        
        {/* Chat Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar relative z-10">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 bg-brand-pale rounded-full flex items-center justify-center mb-3">
                <MessageSquare size={24} className="text-brand-blue" />
              </div>
              <h3 className="text-brand-navy font-bold mb-1">No messages yet</h3>
              <p className="text-brand-muted text-xs max-w-xs">Send a message to the institute support team. We're here to help you succeed.</p>
            </div>
          )}
          
          {messages.map((msg: any) => {
            const isMe = msg.sender_name === currentUsername;
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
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
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        {!isAdmin && (
          <div className="p-4 bg-gray-50 border-t border-brand-border relative z-10">
            <form onSubmit={handleSend} className="flex gap-3">
              <input 
                type="text" 
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                placeholder="Type your message here..."
                className="flex-1 bg-white border border-brand-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all shadow-sm"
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
        )}
      </div>
    </div>
  );
}