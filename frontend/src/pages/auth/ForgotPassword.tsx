import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Mail, ArrowLeft } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/password/reset-request/', { email });
      setSent(true);
    } catch (err) {
      alert("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <Link to="/login" className="text-brand-muted text-sm flex items-center gap-2 mb-6 hover:text-brand-blue">
          <ArrowLeft size={16}/> Back to login
        </Link>

        {!sent ? (
          <>
            <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <Mail className="text-brand-blue" size={28} />
            </div>
            <h1 className="text-2xl font-bold text-brand-navy mb-2">Forgot your password?</h1>
            <p className="text-sm text-brand-muted mb-6">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="input-field py-3"
                required
              />
              <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-brand-navy mb-2">Check your email</h1>
            <p className="text-sm text-brand-muted">
              If <strong>{email}</strong> is registered, a reset link has been sent.
              Check your inbox (or the Django console in dev mode).
            </p>
          </>
        )}
      </div>
    </div>
  );
}