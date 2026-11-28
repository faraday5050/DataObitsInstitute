import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { MessageSquare, Search, ChevronRight, Inbox, Plus, X } from "lucide-react";

export default function AdminInboxList() {
  const [threads, setThreads] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [students, setStudents] = useState<any[]>([]);
  const [studentSearch, setStudentSearch] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem('access_token');
  const currentUsername = token ? JSON.parse(atob(token.split('.')[1])).username : "";

  // Fetch Threads
  useEffect(() => {
    api.get('/messages/')
      .then(res => {
        const data = res.data.results ? res.data.results : res.data;
        
        const grouped = data.reduce((acc: any, msg: any) => {
          const isMe = msg.sender_name === currentUsername;
          const studentId = isMe ? msg.receiver : msg.sender;
          const studentName = isMe ? (msg.receiver_name || "Student") : msg.sender_name;

          if (!acc[studentId]) {
            acc[studentId] = { 
              studentId, studentName, lastMessage: msg.content, 
              lastTime: msg.created_at, unread: 0
            };
          } else {
            if (new Date(msg.created_at) > new Date(acc[studentId].lastTime)) {
               acc[studentId].lastMessage = msg.content;
               acc[studentId].lastTime = msg.created_at;
            }
          }
          if (!msg.is_read && !isMe) acc[studentId].unread += 1;
          return acc;
        }, {});

        const sorted = Object.values(grouped).sort((a: any, b: any) => 
          new Date(b.lastTime).getTime() - new Date(a.lastTime).getTime()
        );
        
        setThreads(sorted);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [currentUsername]);

  // Fetch all students for the modal
  const fetchStudents = () => {
    // FIXED URL: Added /auth/
    api.get('/auth/admin/students/') 
      .then(res => {
        setStudents(res.data.results ? res.data.results : res.data);
      })
      .catch(err => console.error("Failed to load students", err));
  };

  const openNewMessageModal = () => {
    fetchStudents();
    setShowNewMessageModal(true);
  };

  const filtered = threads.filter(t => t.studentName.toLowerCase().includes(search.toLowerCase()));
  const filteredStudents = students.filter(s => 
    (s.username || s.full_name).toLowerCase().includes(studentSearch.toLowerCase())
  );

  if (loading) return <div className="p-8 text-center text-brand-muted animate-pulse">Loading inbox...</div>;

  return (
    <div className="fade-in max-w-4xl mx-auto">
      
      {/* 1. HERO HEADER */}
      <div className="relative mb-8 rounded-3xl overflow-hidden bg-brand-navy border border-brand-blue/30 shadow-[0_0_40px_rgba(48,72,245,0.15)] p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand-blue/20 border border-brand-blue/30 text-brand-pale px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            <Inbox size={14} className="text-cyan-400"/> Communications
          </div>
          <h1 className="text-3xl font-extrabold text-white mb-2">Student Inbox</h1>
          <p className="text-brand-pale text-sm">Select a student to view their messages and reply.</p>
        </div>
        
        <button 
          onClick={openNewMessageModal}
          className="relative z-10 btn-primary py-2.5 px-5 text-sm font-bold flex items-center gap-2 shadow-lg bg-brand-blue hover:bg-blue-600 border-none"
        >
          <Plus size={18} /> New Message
        </button>
      </div>

      {/* 2. INBOX CONTAINER */}
      <div className="card p-0 overflow-hidden border border-brand-border shadow-sm">
        
        {/* Search Bar */}
        <div className="p-4 border-b border-brand-border bg-gray-50/50">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-brand-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search by student name..." 
              className="input-field pl-10 bg-white"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Thread List */}
        <div className="divide-y divide-brand-border bg-white">
          {filtered.map((thread: any) => (
            <Link 
              key={thread.studentId}
              to={`/app/faraday-secure-domain/messages/${thread.studentId}`}
              className="flex items-center gap-4 p-5 hover:bg-blue-50/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-lg uppercase flex-shrink-0 shadow-sm border-2 border-white ring-1 ring-gray-100 group-hover:ring-brand-blue/30 transition-all">
                {thread.studentName.charAt(0)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className={`font-bold text-lg leading-tight ${thread.unread > 0 ? 'text-brand-navy' : 'text-gray-600'}`}>
                    {thread.studentName}
                  </h3>
                  <span className="text-xs text-brand-muted font-medium whitespace-nowrap ml-4">
                    {new Date(thread.lastTime).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <p className={`text-sm truncate ${thread.unread > 0 ? 'text-brand-navy font-medium' : 'text-brand-muted'}`}>
                    {thread.lastMessage}
                  </p>
                  {thread.unread > 0 && (
                    <span className="bg-brand-blue text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 shadow-sm">
                      {thread.unread} New
                    </span>
                  )}
                </div>
              </div>
              
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors">
                <ChevronRight size={18} />
              </div>
            </Link>
          ))}
          
          {filtered.length === 0 && (
            <div className="p-16 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <MessageSquare size={32} className="text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-brand-navy mb-1">No messages found</h3>
              <p className="text-sm text-brand-muted">
                {search ? "No students match your search query." : "When students message you, they will appear here."}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* NEW MESSAGE MODAL */}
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
                    navigate(`/app/faraday-secure-domain/messages/${student.id}`);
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