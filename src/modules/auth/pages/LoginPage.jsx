import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  Baby,
  ArrowRight,
  Mail,
  Lock,
  CheckCircle2,
  ShieldCheck,
  Loader2,
  AlertCircle 
} from "lucide-react";
// Ensure this path matches your folder structure
import { useAuth } from "../../../store/AuthContext"; 

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  // State
  const [role, setRole] = useState("admin");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const roles = [
    {
      id: "admin",
      label: "Principal",
      icon: LayoutDashboard,
      desc: "System Control",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      border: "group-hover:border-indigo-200",
      ring: "ring-indigo-500",
    },
    {
      id: "teacher",
      label: "Teacher",
      icon: GraduationCap,
      desc: "Class Mgmt",
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "group-hover:border-violet-200",
      ring: "ring-violet-500",
    },
    {
      id: "student",
      label: "Student",
      icon: Users,
      desc: "Portal",
      color: "text-sky-600",
      bg: "bg-sky-50",
      border: "group-hover:border-sky-200",
      ring: "ring-sky-500",
    },
    {
      id: "parent",
      label: "Parent",
      icon: Baby,
      desc: "Tracking",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "group-hover:border-emerald-200",
      ring: "ring-emerald-500",
    },
  ];

  // --- THIS WAS MISSING ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(""); 
  };
  // ------------------------

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // 1. Validation
    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 4) {
      setError("Password must be at least 4 characters long.");
      return;
    }

    setLoading(true);

    try {
      // 2. PASS THE 'role' STATE TO THE API
      // This tells the API to force the user into the role selected on screen
      const user = await login({ 
        email: formData.email, 
        password: formData.password,
        role: role // <--- Passed UI Role to API
      });
      
      // 3. Navigate
      if (user.role === "student") {
        navigate("/portal/student");
      } else if (user.role === "parent") {
        navigate("/portal/parent");
      } else {
        // Admin and Teachers go to Dashboard
        navigate("/dashboard");
      }

    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data?.message || "Login failed. Please check credentials.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const activeRoleObj = roles.find((r) => r.id === role);
  const activeColorClass = activeRoleObj ? activeRoleObj.color : "text-indigo-600";
  const activeRingClass = activeRoleObj ? activeRoleObj.ring : "ring-indigo-500";

  return (
    <div className="min-h-screen w-full flex bg-slate-50/50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* --- LEFT SIDE: FORM --- */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center items-center px-6 sm:px-12 xl:px-24 py-12 bg-white relative z-10">
        <div
          className={`max-w-[480px] w-full space-y-8 transition-all duration-700 ease-out transform ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Header */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 mb-6 group cursor-pointer">
              <div className="p-2.5 bg-slate-900 rounded-xl text-white shadow-lg shadow-slate-200 transition-transform group-hover:scale-105 duration-300">
                <ShieldCheck size={26} strokeWidth={2.5} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">
                The Punjab School
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Welcome back
            </h2>
            <p className="text-slate-500 text-base sm:text-lg">
              Choose your profile to access the dashboard.
            </p>
          </div>

          {/* Role Selector Grid */}
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
              Select Profile
            </label>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {roles.map((r) => {
                const isActive = role === r.id;
                const Icon = r.icon;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`
                      group relative flex items-center p-3.5 sm:p-4 rounded-2xl border text-left transition-all duration-300 ease-in-out
                      ${
                        isActive
                          ? `border-transparent bg-white shadow-xl shadow-slate-200/60 ring-2 ${r.ring}`
                          : "border-slate-100 bg-slate-50/50 hover:bg-white hover:border-slate-200 hover:shadow-md"
                      }
                    `}
                  >
                    <div
                      className={`p-2.5 rounded-xl mr-3.5 transition-colors duration-300 ${
                        isActive
                          ? r.bg + " " + r.color
                          : "bg-white text-slate-400 shadow-sm"
                      }`}
                    >
                      <Icon size={20} strokeWidth={2.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span
                        className={`block text-sm font-bold truncate transition-colors ${
                          isActive
                            ? "text-slate-900"
                            : "text-slate-600 group-hover:text-slate-900"
                        }`}
                      >
                        {r.label}
                      </span>
                      <span className="block text-[11px] font-medium text-slate-400 truncate">
                        {r.desc}
                      </span>
                    </div>
                    {isActive && (
                      <div
                        className={`absolute top-3 right-3 ${r.color} animate-in fade-in zoom-in duration-300`}
                      >
                        <CheckCircle2 size={16} strokeWidth={3} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 border border-red-100">
              <AlertCircle size={18} /> 
              <span className="font-medium">{error}</span>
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
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-slate-600 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="username"
                    placeholder="name@school.com"
                    className={`w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 ${activeRingClass} focus:border-transparent transition-all duration-200 hover:bg-white hover:border-slate-300 shadow-sm`}
                  />
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between items-center mb-2 ml-1">
                  <label className="block text-sm font-semibold text-slate-700">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className={`text-xs font-semibold ${activeColorClass} hover:underline transition-all`}
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-slate-600 transition-colors">
                    <Lock size={18} />
                  </div>
                  <input
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className={`w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 ${activeRingClass} focus:border-transparent transition-all duration-200 hover:bg-white hover:border-slate-300 shadow-sm`}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`
                w-full relative overflow-hidden py-3.5 rounded-xl font-bold text-white shadow-lg shadow-slate-300/50
                transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed
                ${
                  role === "admin"
                    ? "bg-indigo-600 hover:bg-indigo-500"
                    : role === "teacher"
                    ? "bg-violet-600 hover:bg-violet-500"
                    : role === "student"
                    ? "bg-sky-600 hover:bg-sky-500"
                    : "bg-emerald-600 hover:bg-emerald-500"
                }
              `}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={18} strokeWidth={2.5} />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Footer Hints */}
          <div className="pt-6 border-t border-slate-100">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-500 font-medium">
              <div 
                className="flex items-center gap-1.5 cursor-pointer hover:text-slate-800 transition-colors"
                onClick={() => setFormData({email:'admin@school.com', password:'password'})}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                Admin: admin@school.com
              </div>
              <div 
                className="flex items-center gap-1.5 cursor-pointer hover:text-slate-800 transition-colors"
                onClick={() => setFormData({email:'student@school.com', password:'password'})}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                Student: student@school.com
              </div>
              <div 
                className="flex items-center gap-1.5 cursor-pointer hover:text-slate-800 transition-colors"
                onClick={() => setFormData({email:'parent@school.com', password:'password'})}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Parent: parent@school.com
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: DECORATIVE --- */}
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
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white leading-tight mb-4 mt-2">
              Empowering the next generation of learners.
            </h3>
            <p className="text-indigo-100/80 leading-relaxed mb-8 text-sm font-light">
              "EduNexus has revolutionized how we manage our curriculum. The seamless integration between teachers, parents, and students is exactly what modern education needs."
            </p>
            <div className="flex items-center gap-4 pt-6 border-t border-white/10">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 p-0.5">
                <div className="h-full w-full rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-white">AH</div>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Ahmed Durrani</p>
                <p className="text-xs text-indigo-300">Principal, The Punjab School</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;