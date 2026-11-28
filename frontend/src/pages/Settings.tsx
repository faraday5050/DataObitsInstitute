import { useEffect, useState } from "react";
import api from "../lib/api";
import { 
  User, Shield, Settings as SettingsIcon, 
  Camera, Mail, Phone, MapPin, Globe, Lock, 
  CheckCircle2, Save, Loader2
} from "lucide-react";

const AVATAR_PRESETS = [
  "nova", "sage", "river", "atlas", "echo", "zara", "leo", "maya",
];

const getDiceBearUrl = (seed: string) =>
  `https://api.dicebear.com/7.x/notionists/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;

// --- SKELETON COMPONENTS ---
const SkeletonSettingsForm = () => (
  <div className="card p-6 md:p-8 border border-gray-200 shadow-sm animate-pulse">
    <div className="mb-6">
      <div className="h-6 bg-gray-200 rounded w-48 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
    </div>

    {/* Avatar Section Skeleton */}
    <div className="flex flex-col sm:flex-row items-start gap-6 pb-6 border-b border-gray-100">
      <div className="w-24 h-24 rounded-full bg-gray-200 shrink-0"></div>
      <div className="flex-1">
        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-64 mb-4"></div>
        <div className="h-8 bg-gray-200 rounded w-32"></div>
      </div>
    </div>

    {/* Presets Skeleton */}
    <div className="mt-6">
      <div className="h-3 bg-gray-200 rounded w-32 mb-3"></div>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="aspect-square bg-gray-200 rounded-lg"></div>
        ))}
      </div>
    </div>

    {/* Form Fields Skeleton */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {[...Array(4)].map((_, i) => (
        <div key={i}>
          <div className="h-3 bg-gray-200 rounded w-24 mb-2"></div>
          <div className="h-10 bg-gray-200 rounded-lg w-full"></div>
        </div>
      ))}
    </div>

    {/* Bio Skeleton */}
    <div className="mt-6">
      <div className="h-3 bg-gray-200 rounded w-16 mb-2"></div>
      <div className="h-24 bg-gray-200 rounded-lg w-full"></div>
    </div>

    {/* Save Button Skeleton */}
    <div className="pt-4 border-t border-gray-100 flex justify-end mt-6">
      <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
    </div>
  </div>
);

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [user, setUser] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [timezone, setTimezone] = useState("Africa/Lagos");
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    api.get('/auth/me/').then(res => {
      const u = res.data;
      setUser(u);
      setFullName(u.full_name || "");
      setPhone(u.phone || "");
      setLocation(u.location || "");
      setBio(u.bio || "");
      setSelectedPreset(u.avatar_preset || "");
      if (u.avatar) setAvatarPreview(u.avatar);
    });
  }, []);

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setSelectedPreset("");
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handlePresetSelect = (preset: string) => {
    setSelectedPreset(preset);
    setAvatarFile(null);
    setAvatarPreview(null);
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("full_name", fullName);
      formData.append("phone", phone);
      formData.append("location", location);
      formData.append("bio", bio);
      if (avatarFile) formData.append("avatar", avatarFile);
      if (selectedPreset) formData.append("avatar_preset", selectedPreset);

      await api.patch('/auth/profile/update/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      showMessage("Profile saved successfully.");
    } catch (err) {
      showMessage("Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const savePassword = async () => {
    if (newPassword !== confirmPassword) return showMessage("Passwords don't match.");
    if (newPassword.length < 8) return showMessage("Password must be at least 8 characters.");
    setSaving(true);
    try {
      await api.post('/auth/password/change/', {
        current_password: currentPassword,
        new_password: newPassword,
      });
      setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
      showMessage("Password changed successfully.");
    } catch (err: any) {
      showMessage(err.response?.data?.current_password?.[0] || "Failed to change password.");
    } finally {
      setSaving(false);
    }
  };

  const savePreferences = async () => {
    setSaving(true);
    try {
      await api.patch('/auth/profile/update/', { });
      showMessage("Preferences saved.");
    } catch (err) {
      showMessage("Failed to save preferences.");
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: <User size={18} /> },
    { id: "security", label: "Security", icon: <Shield size={18} /> },
    { id: "preferences", label: "Preferences", icon: <SettingsIcon size={18} /> },
  ];

  // --- SKELETON LOADING STATE ---
  if (!user) {
    return (
      <div className="fade-in max-w-[1000px] mx-auto pb-12">
        {/* HEADER SKELETON */}
        <div className="relative mb-8 rounded-3xl overflow-hidden bg-gray-200 border border-gray-300 p-8 md:p-12 min-h-[160px] animate-pulse">
          <div className="relative z-10">
            <div className="h-8 bg-gray-300 rounded w-64 mb-3"></div>
            <div className="h-4 bg-gray-300 rounded w-96"></div>
          </div>
        </div>

        {/* LAYOUT SKELETON */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* TABS SKELETON */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="flex flex-row md:flex-col gap-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-200 rounded-xl w-full animate-pulse"></div>
              ))}
            </div>
          </div>

          {/* FORM SKELETON */}
          <div className="flex-1">
            <SkeletonSettingsForm />
          </div>
        </div>
      </div>
    );
  }

  const initials = (user.full_name || user.username)
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="fade-in max-w-[1000px] mx-auto pb-12">
      
      <div className="relative mb-8 rounded-3xl overflow-hidden bg-brand-navy border border-brand-blue/30 shadow-[0_0_40px_rgba(48,72,245,0.15)] p-8 md:p-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold text-white mb-2">Account Settings</h1>
          <p className="text-brand-pale text-sm max-w-lg">
            Manage your personal information, secure your account, and customize your experience.
          </p>
        </div>
      </div>

      {message && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl flex items-center gap-2 text-sm font-bold">
          <CheckCircle2 size={18}/> {message}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-8">
        
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="flex flex-row md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? "bg-brand-blue text-white shadow-md" 
                    : "bg-white text-brand-muted hover:bg-gray-50 hover:text-brand-navy border border-transparent hover:border-brand-border"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1">
          <div className="card p-6 md:p-8 border border-brand-border shadow-sm">
            
            {/* PROFILE TAB */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-brand-navy mb-1">Profile Information</h2>
                  <p className="text-xs text-brand-muted mb-6">This information will be visible on your certificates and shared with instructors.</p>
                </div>

                {/* Avatar Section */}
                <div className="flex flex-col sm:flex-row items-start gap-6 pb-6 border-b border-gray-100">
                  <div className="relative group cursor-pointer flex-shrink-0">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-blue to-cyan-400 flex items-center justify-center overflow-hidden shadow-lg border-4 border-white ring-1 ring-gray-200">
                      {avatarPreview ? (
                        <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover"/>
                      ) : selectedPreset ? (
                        <img src={getDiceBearUrl(selectedPreset)} alt="Preset avatar" className="w-full h-full object-cover bg-white"/>
                      ) : (
                        <span className="text-white text-3xl font-bold">{initials}</span>
                      )}
                    </div>
                    <label className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Camera size={24} className="text-white" />
                      <input type="file" accept="image/*" className="hidden" onChange={handleAvatarFile} />
                    </label>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-brand-navy text-sm mb-1">Profile Picture</h4>
                    <p className="text-xs text-brand-muted mb-3">Upload a photo or pick a preset avatar below.</p>
                    <label className="btn-secondary py-1.5 px-4 text-xs cursor-pointer inline-block">
                      Upload New
                      <input type="file" accept="image/*" className="hidden" onChange={handleAvatarFile} />
                    </label>
                  </div>
                </div>

                {/* Preset Avatars (DiceBear) */}
                <div>
                  <label className="block text-xs font-bold text-brand-navy mb-3 uppercase tracking-wide">Or pick a preset</label>
                  <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                    {AVATAR_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => handlePresetSelect(preset)}
                        className={`aspect-square rounded-lg flex items-center justify-center bg-white border-2 transition-all overflow-hidden ${
                          selectedPreset === preset 
                            ? "ring-2 ring-brand-blue ring-offset-2 scale-105 border-brand-blue" 
                            : "border-gray-200 hover:scale-105 hover:border-brand-blue"
                        }`}
                      >
                        <img src={getDiceBearUrl(preset)} alt={preset} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-2 uppercase tracking-wide">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-3 text-brand-muted" />
                      <input type="text" className="input-field pl-10" value={fullName} onChange={e => setFullName(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-2 uppercase tracking-wide">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3 text-brand-muted" />
                      <input type="email" className="input-field pl-10 bg-gray-50 text-gray-500" value={user.email} disabled />
                    </div>
                    <p className="text-[10px] text-brand-muted mt-1">Email cannot be changed directly.</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-2 uppercase tracking-wide">Phone Number</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-3 text-brand-muted" />
                      <input type="text" className="input-field pl-10" value={phone} onChange={e => setPhone(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-2 uppercase tracking-wide">Location</label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3 top-3 text-brand-muted" />
                      <input type="text" className="input-field pl-10" value={location} onChange={e => setLocation(e.target.value)} />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy mb-2 uppercase tracking-wide">Bio</label>
                  <textarea className="input-field" rows={4} value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell us about yourself..." />
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-end">
                  <button onClick={saveProfile} disabled={saving} className="btn-primary py-2.5 px-6 flex items-center gap-2 shadow-md">
                    {saving ? <Loader2 className="animate-spin" size={16}/> : <Save size={16}/>} Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* SECURITY TAB */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-brand-navy mb-1">Security</h2>
                  <p className="text-xs text-brand-muted mb-6">Change your password to keep your account secure.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-2">Current Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-3 text-brand-muted" />
                      <input type="password" className="input-field pl-10" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="••••••••" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-brand-navy mb-2">New Password</label>
                      <input type="password" className="input-field" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Min 8 characters" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-brand-navy mb-2">Confirm New Password</label>
                      <input type="password" className="input-field" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Repeat new password" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-end">
                  <button onClick={savePassword} disabled={saving} className="btn-primary py-2.5 px-6 flex items-center gap-2 shadow-md">
                    {saving ? <Loader2 className="animate-spin" size={16}/> : <Shield size={16}/>} Change Password
                  </button>
                </div>
              </div>
            )}

            {/* PREFERENCES TAB */}
            {activeTab === "preferences" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-brand-navy mb-1">Preferences</h2>
                  <p className="text-xs text-brand-muted mb-6">Customize the look and feel of your learning environment.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-2 uppercase tracking-wide">Language</label>
                    <div className="relative">
                      <Globe size={16} className="absolute left-3 top-3 text-brand-muted" />
                      <select className="input-field pl-10 appearance-none bg-white" value={language} onChange={e => setLanguage(e.target.value)}>
                        <option value="en">English (UK)</option>
                        <option value="en-us">English (US)</option>
                        <option value="fr">French</option>
                        <option value="es">Spanish</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-2 uppercase tracking-wide">Timezone</label>
                    <select className="input-field appearance-none bg-white" value={timezone} onChange={e => setTimezone(e.target.value)}>
                      <option value="Africa/Lagos">(GMT+01:00) West Central Africa (Lagos)</option>
                      <option value="Europe/London">(GMT+00:00) London</option>
                      <option value="America/New_York">(GMT-05:00) Eastern Time (US)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-end">
                  <button onClick={savePreferences} disabled={saving} className="btn-primary py-2.5 px-6 flex items-center gap-2 shadow-md">
                    {saving ? <Loader2 className="animate-spin" size={16}/> : <Save size={16}/>} Save Preferences
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}