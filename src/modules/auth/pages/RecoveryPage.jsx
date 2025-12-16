import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, ArrowLeft, CheckCircle2, 
  Loader2, ShieldCheck, KeyRound 
} from 'lucide-react';

const RecoveryPage = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // --- LOCAL LOGIC (No Import Needed) ---
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Start Loading
    setIsLoading(true);

    // 2. Simulate API Call (1.5 seconds)
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true); // Show Success Screen
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50/50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* LEFT SIDE */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center items-center px-6 sm:px-12 bg-white relative z-10">
        <div className="max-w-[420px] w-full animate-in fade-in slide-in-from-left-4 duration-700">
          
          <div className="mb-8">
            <Link to="/login" className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors mb-6 group">
              <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Login
            </Link>
            
            <div className="inline-flex items-center gap-2 mb-4 p-2 bg-indigo-50 rounded-xl text-indigo-600">
              <KeyRound size={24} />
            </div>
            
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Forgot Password?</h1>
            <p className="text-slate-500 mt-2">No worries, we'll send you reset instructions.</p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-1 active:translate-y-0"
              >
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : "Reset Password"}
              </button>
            </form>
          ) : (
            <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl text-center animate-in zoom-in-95 duration-300">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-lg font-bold text-emerald-900">Check your email</h3>
              <p className="text-sm text-emerald-700/80 mt-1">
                We have sent a password reset link to <span className="font-bold">{email}</span>.
              </p>
              <button onClick={() => setIsSubmitted(false)} className="mt-4 text-xs font-bold text-emerald-700 underline hover:text-emerald-900">
                Try another email
              </button>
            </div>
          )}

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden lg:flex lg:w-[45%] relative bg-slate-900 overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-indigo-950"></div>
        <div className="relative z-10 text-center px-10">
          <div className="inline-block p-4 bg-white/10 backdrop-blur-md rounded-2xl mb-6 border border-white/10 shadow-2xl">
            <ShieldCheck size={48} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Secure Recovery</h2>
          <p className="text-indigo-200 mt-2 text-sm max-w-xs mx-auto leading-relaxed">
            Your account security is our priority. We use secure tokens to ensure only you can access your account.
          </p>
        </div>
      </div>

    </div>
  );
};

export default RecoveryPage;