import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Lock, Eye, EyeOff } from "lucide-react";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) return alert("Passwords don't match.");
    if (password.length < 8) return alert("Password must be at least 8 characters.");
    setLoading(true);
    try {
      await api.post('/auth/password/reset-confirm/', { token, new_password: password });
      alert("Password reset successfully. You can now log in.");
      navigate('/login');
    } catch (err: any) {
      alert(err.response?.data?.error || "Invalid or expired reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-4">
          <Lock className="text-brand-blue" size={28} />
        </div>
        <h1 className="text-2xl font-bold text-brand-navy mb-2">Set new password</h1>
        <p className="text-sm text-brand-muted mb-6">Choose a strong password for your account.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              placeholder="New password (min 8 chars)"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="input-field py-3 pr-10"
              required
            />
            <button type="button" onClick={() => setShow(!show)} className="absolute inset-y-0 right-0 pr-3 text-brand-muted">
              {show ? <EyeOff size={18}/> : <Eye size={18}/>}
            </button>
          </div>
          <input
            type={show ? "text" : "password"}
            placeholder="Confirm new password"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            className="input-field py-3"
            required
          />
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
}