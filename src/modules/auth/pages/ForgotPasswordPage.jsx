import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ArrowLeft,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from "lucide-react";
// Ensure this path matches your API location
import { sendForgotPasswordEmail } from "../../../api/authApi";

const ForgotPasswordPage = () => {
  // State
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [mounted, setMounted] = useState(false);

  // Mount Animation Trigger
  useEffect(() => {
    setMounted(true);
  }, []);

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!validateEmail(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setLoading(true);

    try {
      await sendForgotPasswordEmail(email);
      setStatus({
        type: "success",
        message: "Reset link sent! Please check your inbox and spam folder.",
      });
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        "Something went wrong. Please try again.";
      setStatus({ type: "error", message: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50/50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* --- LEFT SIDE: FORM --- */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center items-center px-6 sm:px-12 xl:px-24 py-12 bg-white relative z-10">
        {/* Back Button (Absolute Top Left) */}
        <div className="absolute top-6 left-6 sm:top-10 sm:left-10">
          <Link
            to="/login"
            className="group flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <div className="p-2 rounded-full bg-slate-50 group-hover:bg-indigo-50 transition-colors">
              <ArrowLeft
                size={18}
                className="transition-transform group-hover:-translate-x-1"
              />
            </div>
            Back to Login
          </Link>
        </div>

        <div
          className={`max-w-[480px] w-full space-y-8 transition-all duration-700 ease-out transform ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Header */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 mb-6">
              <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-200">
                <KeyRound size={26} strokeWidth={2.5} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">
                Account Recovery
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Forgot Password?
            </h2>
            <p className="text-slate-500 text-base sm:text-lg">
              Don't worry, it happens to the best of us. Enter your email
              associated with your account.
            </p>
          </div>

          {/* Alerts (Success / Error) */}
          {status.message && (
            <div
              className={`
                p-4 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 border
                ${
                  status.type === "error"
                    ? "bg-red-50 text-red-600 border-red-100"
                    : "bg-emerald-50 text-emerald-700 border-emerald-100"
                }
              `}
            >
              {status.type === "error" ? (
                <AlertCircle size={20} className="shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 size={20} className="shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-semibold text-sm">
                  {status.type === "error" ? "Error" : "Check your mail"}
                </h4>
                <p className="text-sm opacity-90">{status.message}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mt-8">
            <div className="space-y-5">
              <div className="group">
                <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status.message) setStatus({ type: "", message: "" });
                    }}
                    required
                    autoComplete="email"
                    placeholder="name@school.com"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:bg-white hover:border-slate-300 shadow-sm"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative overflow-hidden py-3.5 rounded-xl font-bold text-white shadow-lg shadow-indigo-200 bg-indigo-600 hover:bg-indigo-500 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending Link...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <Mail size={18} strokeWidth={2.5} />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Footer Info */}
          <div className="pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-medium">
              Remember your password?{" "}
              <Link to="/login" className="text-indigo-600 hover:underline">
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: DECORATIVE (Exact Same as Login) --- */}
      <div className="hidden lg:flex lg:w-[45%] relative bg-slate-900 overflow-hidden items-center justify-center">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(#6366f1 1px, transparent 1px)`,
            backgroundSize: `32px 32px`,
          }}
        ></div>
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[100px] animate-pulse duration-[4s]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10 w-full max-w-[420px] px-8">
          <div className="relative bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/20">
            <div className="absolute -top-6 -left-6 bg-indigo-600 text-white p-4 rounded-2xl shadow-lg shadow-indigo-900/40 transform rotate-3">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-2xl font-bold text-white leading-tight mb-4 mt-2">
              Secure & Reliable.
            </h3>
            <p className="text-indigo-100/80 leading-relaxed mb-8 text-sm font-light">
              "We take the security of your data seriously. Our advanced
              encryption ensures your personal information and student records
              are always protected."
            </p>
            <div className="flex items-center gap-4 pt-6 border-t border-white/10">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 p-0.5">
                <div className="h-full w-full rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-white">
                  IT
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">IT Support</p>
                <p className="text-xs text-indigo-300">System Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
