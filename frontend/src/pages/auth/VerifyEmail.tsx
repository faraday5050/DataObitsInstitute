import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/api";
import { CheckCircle, XCircle, Loader } from "lucide-react";

export default function VerifyEmail() {
  const { token } = useParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setErrorMsg("No verification token provided.");
      return;
    }

    api.post(`/auth/verify-email/${token}/`)
      .then(() => setStatus("success"))
      .catch((err) => {
        setStatus("error");
        setErrorMsg(err.response?.data?.error || "This link is invalid or has already been used.");
      });
  }, [token]);

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        {status === "loading" && (
          <>
            <Loader className="animate-spin mx-auto text-brand-blue mb-4" size={40}/>
            <h1 className="text-2xl font-bold text-brand-navy mb-2">Verifying your email...</h1>
            <p className="text-sm text-brand-muted">Please wait a moment.</p>
          </>
        )}
        {status === "success" && (
          <>
            <CheckCircle className="mx-auto text-green-500 mb-4" size={48}/>
            <h1 className="text-2xl font-bold text-brand-navy mb-2">Email Verified!</h1>
            <p className="text-sm text-brand-muted mb-6">
              Your email has been successfully verified. You now have full access to all Data Obits features.
            </p>
            <Link to="/app/dashboard" className="btn-primary w-full py-3 inline-block">
              Go to Dashboard
            </Link>
          </>
        )}
        {status === "error" && (
          <>
            <XCircle className="mx-auto text-red-500 mb-4" size={48}/>
            <h1 className="text-2xl font-bold text-brand-navy mb-2">Verification Failed</h1>
            <p className="text-sm text-brand-muted mb-6">{errorMsg}</p>
            <Link to="/app/dashboard" className="btn-primary w-full py-3 inline-block">
              Go to Dashboard
            </Link>
          </>
        )}
      </div>
    </div>
  );
}