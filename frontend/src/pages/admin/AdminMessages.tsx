import { useEffect, useState, useRef } from "react";
import api from "../../lib/api";
import { Send, User, MessageSquare, Search, ShieldCheck, Clock, ChevronRight, X, Plus } from "lucide-react"; 
import { useNavigate } from "react-router-dom";

export default function AdminMessages() {
  const [allMessages, setAllMessages] = useState<any[]>([]);
  const [selectedThread, setSelectedThread] = useState<any>(null);
  const [newMessage, setNewMessage] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState<any[]>([]);
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [studentSearch, setStudentSearch] = useState("");
  
  const bottomRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('access_token');
  let adminUsername = "faraday"; 
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      adminUsername = payload.username || "faraday";
    } catch (e) {}
  }

  // --- FETCH ALL PAGES RECURSIVELY ---
  const fetchAllMessages = async (url = '/messages/') => {
    try {
      const res = await api.get(url);
      const data = res.data;
      
      let messages = data.results || data;
      
      // If there's a next page, fetch it and append
      if (data.next) {
        // Extract the path from the next URL (e.g., "/api/messages/?page=2")
        const nextPath = data.next.replace(/^.*\/api/, '');
        const nextRes = await api.get(nextPath);
        messages = [...messages, ...(nextRes.data.results || nextRes.data)];
      }
      
      setAllMessages(messages);
      setLoading(false);
    } catch (err) {
      console.error("Error loading messages:", err);
      setLoading(false);
    }
  };

  const fetchStudents = () => {
    api.get('/auth/admin/students/') 
      .then(res => setStudents(res.data.results ? res.data.results : res.data))
      .catch(err => console.error("Failed to load students", err));
  };

  useEffect(() => {
    fetchAllMessages();
    const interval = setInterval(fetchAllMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  // --- GROUPING LOGIC (Robust) ---
  const threads = allMessages.reduce((acc: any, msg: any) => {
    // Check if I am the sender
    const isMe = msg.sender_name === adminUsername;
    
    // The student is whoever is NOT me
    const studentId = isMe ? msg.receiver : msg.sender;
    const studentName = isMe ? (msg.receiver_name || "Student") : msg.sender_name;

    // Skip messages where the student name equals my name
    if (studentName === adminUsername) return acc;

    if (!acc[studentId]) {
      acc[studentId] = {
        studentId, studentName, messages: [], unread: 0,
        lastMessage: msg.content, lastMessageTime: msg.created_at
      };
    }
    
    acc[studentId].messages.push(msg);
    acc[studentId].lastMessage = msg.content;
    acc[studentId].lastMessageTime = msg.created_at;
    
    if (!msg.is_read && !isMe) {
      acc[studentId].unread += 1;
    }
    return acc;
  }, {});

  const threadList = Object.values(threads).sort((a: any, b: any) => 
    new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime()
  );

  const filteredThreads = threadList.filter((t: any) => 
    t.studentName.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedThread, allMessages]);

  useEffect(() => {
    if (selectedThread) {
      const updated = threadList.find((t: any) => t.studentId === selectedThread.studentId);
      if (updated) setSelectedThread(updated);
    }
  }, [allMessages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedThread) return;

    try {
      await api.post('/messages/', { 
        content: newMessage,
        receiver_id: selectedThread.studentId 
      });
      setNewMessage("");
      fetchAllMessages();
    } catch (err) {
      alert("Failed to reply. Please try again.");
    }
  };

  const openNewMessageModal = () => {
    fetchStudents();
    setShowNewMessageModal(true);
  };

  const filteredStudents = students.filter((s: any) => 
    (s.username || s.full_name).toLowerCase().includes(studentSearch.toLowerCase())
  );

  if (loading) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading inbox...</div>;

  return (
    <div className="fade-in max-w-[1400px] mx-auto h-[calc(100vh-8rem)]">
      
      <div className="h-full flex border border-brand-border rounded-2xl overflow-hidden shadow-lg bg-white">
        
        {/* LEFT PANEL: Student List */}
        <div className={`w-full md:w-80 border-r border-brand-border flex flex-col bg-gray-50/30 ${selectedThread ? 'hidden md:flex' : 'flex'}`}>
          
          <div className="p-5 border-b border-brand-border bg-brand-navy text-white relative overflow-hidden flex justify-between items-start">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <MessageSquare size={18} className="text-cyan-400"/> Admin Inbox
              </h2>
              <p className="text-[11px] text-brand-pale mt-1">Manage student conversations.</p>
            </div>
            <button 
              onClick={openNewMessageModal} 
              className="relative z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-lg border border-white/20 transition-colors"
              title="New Message"
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="p-3 border-b border-brand-border bg-white">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-brand-muted" size={16} />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="input-field pl-9 py-2 text-sm w-full bg-gray-50 border-0 focus:bg-white focus:ring-1"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {filteredThreads.length === 0 && (
              <div className="p-8 text-center text-brand-muted text-sm flex flex-col items-center">
                <User size={40} className="mb-3 text-gray-300" />
                <p>No conversations found.</p>
              </div>
            )}

            {filteredThreads.map((thread: any) => (
              <button 
                key={thread.studentId}
                onClick={() => setSelectedThread(thread)}
                className={`w-full text-left p-4 border-b border-gray-100 hover:bg-blue-50/50 transition-colors relative ${
                  selectedThread?.studentId === thread.studentId 
                    ? 'bg-blue-50/80 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-brand-blue' 
                    : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold uppercase flex-shrink-0 shadow-sm border border-gray-200">
                    {thread.studentName.charAt(0)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h3 className="font-bold text-brand-navy text-sm truncate">{thread.studentName}</h3>
                      <span className="text-[10px] text-brand-muted whitespace-nowrap ml-2">
                        {new Date(thread.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-brand-muted truncate">{thread.lastMessage}</p>
                  </div>
                  
                  {thread.unread > 0 && (
                    <span className="bg-brand-blue text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                      {thread.unread}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL: Chat Area */}
        <div className={`flex-1 flex flex-col bg-white ${selectedThread ? 'flex' : 'hidden md:flex'}`}>
          {selectedThread ? (
            <>
              <div className="p-4 border-b border-brand-border bg-white flex items-center justify-between z-10 shadow-sm">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setSelectedThread(null)}
                    className="md:hidden text-brand-blue font-bold text-sm mr-2 bg-blue-50 px-2 py-1 rounded"
                  >
                    ← Back
                  </button>
                  <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold uppercase shadow-inner">
                    {selectedThread.studentName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy leading-tight flex items-center gap-1.5">
                      {selectedThread.studentName}
                      <ShieldCheck size={14} className="text-brand-blue" title="Verified Student" />
                    </h3>
                    <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">● Active Student</p>
                  </div>
                </div>
                
                <div className="hidden md:flex items-center gap-1.5 text-xs text-brand-muted font-medium bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                  <Clock size={12}/> Live Sync
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50/50 custom-scrollbar relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none"></div>
                
                {selectedThread.messages.map((msg: any) => {
                  const isMe = msg.sender_name === adminUsername;
                  return (
                    <div key={msg.id} className={`flex flex-col ${isMe ? 'items-start' : 'items-end'} relative z-10`}>
                      {!isMe && (
                        <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1 mr-1">{msg.sender_name}</span>
                      )}
                      
                      <div className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm shadow-sm ${
                        isMe 
                          ? 'bg-brand-blue text-white rounded-bl-none' 
                          : 'bg-white text-brand-navy border border-brand-border rounded-br-none' 
                      }`}>
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                        <p className={`text-[9px] mt-2 font-medium ${isMe ? 'text-blue-200 text-left' : 'text-gray-400 text-right'}`}>
                          {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  )
                })}
                <div ref={bottomRef} />
              </div>

              <div className="p-4 bg-white border-t border-brand-border">
                <form onSubmit={handleSend} className="flex gap-3">
                  <input 
                    type="text" 
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    placeholder={`Reply to ${selectedThread.studentName}...`}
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
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center bg-gray-50/50 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white rounded-3xl shadow-xl border border-gray-100 flex items-center justify-center mb-6">
                  <MessageSquare size={48} className="text-brand-blue" />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-2">Your Admin Inbox</h3>
                <p className="text-sm text-brand-muted max-w-xs">Select a student from the left sidebar to view and reply to their messages.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showNewMessageModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[80vh] flex flex-col shadow-2xl relative overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-brand-navy">Start New Conversation</h3>
              <button onClick={() => setShowNewMessageModal(false)} className="text-gray-400 hover:text-red-500">
                <X size={20}/>
              </button>
            </div>
            
            <div className="p-3 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-brand-muted" size={16} />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  className="input-field pl-9 py-2 text-sm w-full"
                  value={studentSearch}
                  onChange={e => setStudentSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
              {filteredStudents.length === 0 && (
                <p className="text-center text-sm text-brand-muted py-8">No students found.</p>
              )}
              {filteredStudents.map((student: any) => (
                <button
                  key={student.id}
                  onClick={() => {
                    setShowNewMessageModal(false);
                    const newThread = {
                      studentId: student.id,
                      studentName: student.full_name || student.username,
                      messages: [],
                      unread: 0,
                      lastMessage: "No messages yet",
                      lastMessageTime: new Date().toISOString()
                    };
                    setSelectedThread(newThread);
                  }}
                  className="w-full flex items-center gap-3 p-3 hover:bg-brand-pale rounded-xl transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold uppercase shrink-0">
                    {(student.full_name || student.username).charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-brand-navy text-sm truncate">{student.full_name || student.username}</p>
                    <p className="text-xs text-brand-muted truncate">{student.email}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}