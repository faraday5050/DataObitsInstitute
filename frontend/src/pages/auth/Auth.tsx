import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../../lib/api";
import { ArrowRight, Eye, EyeOff, GraduationCap, ArrowLeft } from "lucide-react";

export default function Auth() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoginRoute = location.pathname === '/login';

  const [isSignUp, setIsSignUp] = useState(!isLoginRoute);

  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({ 
    username: "", 
    full_name: "", 
    email: "", 
    password: "" 
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showRegPass, setShowRegPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  useEffect(() => {
    setIsSignUp(!isLoginRoute);
  }, [isLoginRoute]);

  const togglePanel = (signup: boolean) => {
    setIsSignUp(signup);
    navigate(signup ? '/register' : '/login');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login/', loginData);
      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('refresh_token', res.data.refresh);
      navigate('/app/dashboard');
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      await api.post('/auth/register/', registerData);
      alert("Account created! We've sent a verification link to your email. Sign in to continue, then verify to unlock all features.");
      togglePanel(false);
    } catch (err: any) {
      console.error("REGISTER ERROR:", err.response?.data);
      alert(JSON.stringify(err.response?.data || "Unknown Error"));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-bg via-white to-brand-pale flex items-center justify-center p-4 lg:p-0 font-sans relative overflow-hidden">
      
      {/* --- AMBIENT FLOATING BUBBLES (SUGGESTION 1) --- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[10%] w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[40%] right-[30%] w-40 h-40 bg-purple-400/10 rounded-full blur-2xl animate-pulse-slow"></div>
        <div className="absolute bottom-[10%] left-[30%] w-48 h-48 bg-brand-gold/10 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* MOBILE TABS */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-brand-border z-40 flex shadow-sm">
        <button 
          onClick={() => togglePanel(false)}
          className={`flex-1 py-4 text-sm font-bold transition-colors ${!isSignUp ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-brand-muted'}`}
        >
          Sign In
        </button>
        <button 
          onClick={() => togglePanel(true)}
          className={`flex-1 py-4 text-sm font-bold transition-colors ${isSignUp ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-brand-muted'}`}
        >
          Register
        </button>
      </div>

      {/* GLASSMORPHISM CONTAINER */}
      <div className="relative w-full max-w-[1100px] min-h-[650px] bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden flex mt-16 lg:mt-0 z-10">
        
        {/* ================= LEFT SIDE (LOGIN) ================= */}
        <div className={`w-full lg:w-1/2 relative z-10 ${isSignUp ? 'hidden lg:block' : 'block'}`}>
          
          <div className={`absolute inset-0 flex flex-col items-center justify-center p-6 lg:p-12 transition-all duration-700 ease-in-out z-20
            ${isSignUp ? 'opacity-0 pointer-events-none -translate-x-20' : 'opacity-100 pointer-events-auto translate-x-0'}`}>
            <div className="w-full max-w-md">
              <div className="mb-8 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 lg:hidden">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white shadow-lg">
                    <GraduationCap size={20} />
                  </div>
                  <span className="text-base font-bold text-brand-navy">Data Obits Institute</span>
                </div>
                <h1 className="text-3xl font-bold text-brand-navy mb-2">Welcome Back</h1>
                <p className="text-brand-muted text-sm">Please enter your details to sign in.</p>
              </div>
              
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">Username</label>
                  <input type="text" className="input-field py-3" placeholder="Enter your username"
                    value={loginData.username} onChange={e => setLoginData({...loginData, username: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">Password</label>
                  <div className="relative">
                    <input type={showLoginPass ? "text" : "password"} className="input-field py-3 pr-10" placeholder="••••••••"
                      value={loginData.password} onChange={e => setLoginData({...loginData, password: e.target.value})} required />
                    <button type="button" onClick={() => setShowLoginPass(!showLoginPass)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-brand-muted hover:text-brand-navy">
                      {showLoginPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-brand-text">
                    <input type="checkbox" className="rounded border-brand-border text-brand-blue focus:ring-brand-blue" /> Remember me
                  </label>
                  <Link to="/forgot-password" className="font-medium text-brand-blue hover:underline">Forgot password?</Link>
                </div>
                <button type="submit" className="btn-primary w-full py-3.5 flex justify-center items-center gap-2 text-base shadow-lg shadow-brand-blue/20">
                  Sign In <ArrowRight size={18} />
                </button>
              </form>
              
              <div className="mt-6 text-center">
                <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-blue transition-colors">
                  <ArrowLeft size={16} /> Back to Home
                </Link>
              </div>

              <p className="text-center lg:hidden text-sm text-brand-muted mt-4">
                Don't have an account?{" "}
                <button onClick={() => togglePanel(true)} className="text-brand-blue font-bold">Register</button>
              </p>
            </div>
          </div>

          <div className={`hidden lg:block absolute inset-0 bg-brand-deepNavy transition-all duration-700 ease-in-out z-30 
            ${isSignUp ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="glow-orb glow-orb-1"></div>
            <div className="glow-orb glow-orb-2"></div>
            <div className="glow-orb glow-orb-3"></div>

            <div className={`absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white transition-opacity duration-500 delay-200
              ${isSignUp ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
              <div className="mb-8 flex items-center gap-2 text-xl font-bold">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white shadow-lg">D</div>
                Data Obits Institute
              </div>
              <h2 className="text-4xl font-bold mb-4 text-white">Welcome Back!</h2>
              <p className="text-brand-pale text-lg leading-relaxed max-w-md mb-10">
                Already have an account? Sign in to continue your learning journey and build real-world projects.
              </p>
              <button onClick={() => togglePanel(false)} className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-brand-navy py-3.5 px-10 rounded-xl font-bold text-lg shadow-xl">
                Sign In
              </button>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE (REGISTER) ================= */}
        <div className={`w-full lg:w-1/2 relative z-10 ${!isSignUp ? 'hidden lg:block' : 'block'}`}>
          
          <div className={`absolute inset-0 flex flex-col items-center justify-center p-6 lg:p-12 transition-all duration-700 ease-in-out z-20
            ${isSignUp ? 'opacity-100 pointer-events-auto translate-x-0' : 'opacity-0 pointer-events-none translate-x-20'}`}>
            <div className="w-full max-w-md">
              <div className="mb-8 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 lg:hidden">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white shadow-lg">
                    <GraduationCap size={20} />
                  </div>
                  <span className="text-base font-bold text-brand-navy">Data Obits Institute</span>
                </div>
                <h1 className="text-3xl font-bold text-brand-navy mb-2">Create Account</h1>
                <p className="text-brand-muted text-sm">Join thousands of learners today.</p>
              </div>
              
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">Full Name</label>
                  <input type="text" className="input-field py-3" placeholder="e.g. Michael Faraday"
                    onChange={e => setRegisterData({...registerData, full_name: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">Username</label>
                  <input type="text" className="input-field py-3" placeholder="Choose a unique username"
                    onChange={e => setRegisterData({...registerData, username: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">Email Address</label>
                  <input type="email" className="input-field py-3" placeholder="you@example.com"
                    onChange={e => setRegisterData({...registerData, email: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">Password</label>
                  <div className="relative">
                    <input type={showRegPass ? "text" : "password"} className="input-field py-3 pr-10" placeholder="Create a strong password"
                      onChange={e => setRegisterData({...registerData, password: e.target.value})} required />
                    <button type="button" onClick={() => setShowRegPass(!showRegPass)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-brand-muted hover:text-brand-navy">
                      {showRegPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <input type={showConfirmPass ? "text" : "password"} className="input-field py-3 pr-10" placeholder="Confirm your password"
                      onChange={e => setConfirmPassword(e.target.value)} required />
                    <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-brand-muted hover:text-brand-navy">
                      {showConfirmPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full py-3.5 flex justify-center items-center gap-2 text-base shadow-lg shadow-brand-blue/20 mt-4">
                  Sign Up <ArrowRight size={18} />
                </button>
              </form>

              <div className="mt-6 text-center">
                <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-blue transition-colors">
                  <ArrowLeft size={16} /> Back to Home
                </Link>
              </div>

              <p className="text-center lg:hidden text-sm text-brand-muted mt-4">
                Already have an account?{" "}
                <button onClick={() => togglePanel(false)} className="text-brand-blue font-bold">Sign In</button>
              </p>
            </div>
          </div>

          <div className={`hidden lg:block absolute inset-0 bg-brand-deepNavy transition-all duration-700 ease-in-out z-30
            ${isSignUp ? 'translate-x-full' : 'translate-x-0'}`}>
            <div className="glow-orb glow-orb-1"></div>
            <div className="glow-orb glow-orb-2"></div>
            <div className="glow-orb glow-orb-3"></div>

            <div className={`absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white transition-opacity duration-500 delay-200
              ${isSignUp ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
              <div className="mb-8 flex items-center gap-2 text-xl font-bold">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white shadow-lg">D</div>
                Data Obits Institute
              </div>
              <h2 className="text-4xl font-bold mb-4 text-white">New Here?</h2>
              <p className="text-brand-pale text-lg leading-relaxed max-w-md mb-10">
                Start your journey to becoming a Data Expert. Create an account to unlock interactive lessons and projects.
              </p>
              <button onClick={() => togglePanel(true)} className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-brand-navy py-3.5 px-10 rounded-xl font-bold text-lg shadow-xl">
                Register Now
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}