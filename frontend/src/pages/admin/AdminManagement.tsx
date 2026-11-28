import { useEffect, useState } from "react";
import api from "../../lib/api";
import { 
  UserPlus, Shield, CheckCircle, XCircle, 
  Edit2, Save, X, Loader2, Ban, RotateCcw 
} from "lucide-react";

const AVAILABLE_PERMISSIONS = [
  { id: "courses.manage", label: "Manage Courses & Lessons" },
  { id: "submissions.grade", label: "View & Grade Submissions" },
  { id: "students.view", label: "View Student Profiles" },
  { id: "sessions.manage", label: "Manage Learning Sessions" },
  { id: "messages.manage", label: "Access Admin Inbox" },
];

export default function AdminManagement() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // Create Form State
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [adminTitle, setAdminTitle] = useState("");
  const [role, setRole] = useState("instructor");
  const [selectedPerms, setSelectedPerms] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  // Edit Modal State
  const [editingAdmin, setEditingAdmin] = useState<any>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPerms, setEditPerms] = useState<string[]>([]);
  const [editSaving, setEditSaving] = useState(false);

  const fetchAdmins = () => {
    api.get('/auth/admin/manage/')
      .then(res => {
        setAdmins(res.data.results || res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const togglePerm = (permId: string, perms: string[], setter: (p: string[]) => void) => {
    if (perms.includes(permId)) {
      setter(perms.filter(p => p !== permId));
    } else {
      setter([...perms, permId]);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/auth/admin/manage/', {
        username, email, password, full_name: fullName, 
        admin_title: adminTitle, role, permissions: selectedPerms
      });
      alert("Admin created successfully!");
      setShowForm(false);
      setUsername(""); setEmail(""); setPassword(""); setFullName(""); setAdminTitle("");
      setSelectedPerms([]);
      fetchAdmins();
    } catch (err: any) {
      alert(err.response?.data?.username?.[0] || "Failed to create admin.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (admin: any) => {
    if (admin.role === 'owner') return alert("Cannot suspend the Super Admin.");
    const confirmMsg = admin.is_active 
      ? "Are you sure you want to suspend this admin? They will be locked out of the system."
      : "Reactivate this admin?";
    
    if (!window.confirm(confirmMsg)) return;

    try {
      await api.post(`/auth/admin/manage/${admin.id}/toggle_status/`);
      fetchAdmins();
    } catch (err) {
      alert("Failed to update status.");
    }
  };

  const openEdit = (admin: any) => {
    setEditingAdmin(admin);
    setEditTitle(admin.admin_title || "");
    setEditPerms(admin.permissions || []);
  };

  const handleSaveEdit = async () => {
    if (!editingAdmin) return;
    setEditSaving(true);
    try {
      await api.patch(`/auth/admin/manage/${editingAdmin.id}/`, {
        admin_title: editTitle,
        permissions: editPerms
      });
      alert("Admin updated successfully!");
      setEditingAdmin(null);
      fetchAdmins();
    } catch (err) {
      alert("Failed to update admin.");
    } finally {
      setEditSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse">Loading administrators...</div>;

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy mb-2 flex items-center gap-2">
            <Shield className="text-brand-blue" /> Administrator Management
          </h2>
          <p className="text-brand-muted">Invite delegated admins and assign their access levels.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary py-2 px-4 flex items-center gap-2">
          {showForm ? <X size={18}/> : <UserPlus size={18}/>} {showForm ? "Cancel" : "Create Admin"}
        </button>
      </div>

      {showForm && (
        <div className="card mb-8 border-t-4 border-t-brand-blue">
          <h3 className="text-lg font-bold text-brand-navy mb-4">Create New Administrator</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Full Name</label>
                <input type="text" className="input-field" required value={fullName} onChange={e => setFullName(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Admin Title</label>
                <input type="text" className="input-field" required placeholder="e.g. Head of Curriculum" value={adminTitle} onChange={e => setAdminTitle(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Username</label>
                <input type="text" className="input-field" required value={username} onChange={e => setUsername(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Email</label>
                <input type="email" className="input-field" required value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Password</label>
                <input type="text" className="input-field" required value={password} onChange={e => setPassword(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-brand-navy mb-2 mt-4">Assign Permissions</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-gray-50 p-4 rounded-xl border border-brand-border">
                {AVAILABLE_PERMISSIONS.map(perm => (
                  <label key={perm.id} className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 text-brand-blue rounded"
                      checked={selectedPerms.includes(perm.id)}
                      onChange={() => togglePerm(perm.id, selectedPerms, setSelectedPerms)}
                    />
                    <span className="text-sm font-medium text-brand-navy">{perm.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" disabled={saving} className="btn-primary w-full py-3 flex justify-center items-center gap-2 mt-4">
              {saving ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>}
              {saving ? "Creating..." : "Create Administrator Account"}
            </button>
          </form>
        </div>
      )}

      <div className="card p-0 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-brand-border">
            <tr>
              <th className="p-4 font-bold text-brand-navy">Admin</th>
              <th className="p-4 font-bold text-brand-navy">Title</th>
              <th className="p-4 font-bold text-brand-navy">Permissions</th>
              <th className="p-4 font-bold text-brand-navy">Status</th>
              <th className="p-4 font-bold text-brand-navy text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {admins.map((a: any) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-bold text-brand-navy">{a.full_name || a.username}</p>
                  <p className="text-xs text-brand-muted">{a.email}</p>
                </td>
                <td className="p-4">
                  <span className="bg-brand-pale text-brand-navy font-medium px-2 py-1 rounded text-xs">
                    {a.admin_title || "Super Admin"}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {a.role === 'owner' ? (
                      <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded">FULL ACCESS</span>
                    ) : a.permissions?.length > 0 ? (
                      a.permissions.map((p: string) => (
                        <span key={p} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded">{p}</span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400 italic">None</span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col gap-1">
                    {a.is_active ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-1 rounded w-fit"><CheckCircle size={12}/> Active</span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-red-700 bg-red-100 px-2 py-1 rounded w-fit"><XCircle size={12}/> Suspended</span>
                    )}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    {a.role !== 'owner' && (
                      <>
                        <button onClick={() => openEdit(a)} className="text-brand-muted hover:text-brand-blue p-2" title="Edit">
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleToggleStatus(a)} 
                          className={`p-2 ${a.is_active ? 'text-red-400 hover:text-red-600' : 'text-green-400 hover:text-green-600'}`} 
                          title={a.is_active ? "Suspend" : "Reactivate"}
                        >
                          {a.is_active ? <Ban size={16} /> : <RotateCcw size={16} />}
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT MODAL */}
      {editingAdmin && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button onClick={() => setEditingAdmin(null)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500">
              <X size={20}/>
            </button>
            <h3 className="text-xl font-bold text-brand-navy mb-4">Edit Administrator</h3>
            <p className="text-sm text-brand-muted mb-4">Editing <strong>{editingAdmin.full_name || editingAdmin.username}</strong></p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-1">Admin Title</label>
                <input type="text" className="input-field" value={editTitle} onChange={e => setEditTitle(e.target.value)} />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-brand-navy mb-2">Permissions</label>
                <div className="grid grid-cols-1 gap-2 bg-gray-50 p-4 rounded-xl border border-brand-border">
                  {AVAILABLE_PERMISSIONS.map(perm => (
                    <label key={perm.id} className="flex items-center gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 text-brand-blue rounded"
                        checked={editPerms.includes(perm.id)}
                        onChange={() => togglePerm(perm.id, editPerms, setEditPerms)}
                      />
                      <span className="text-sm font-medium text-brand-navy">{perm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button onClick={handleSaveEdit} disabled={editSaving} className="btn-primary w-full py-3 flex justify-center items-center gap-2">
                {editSaving ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>}
                {editSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}