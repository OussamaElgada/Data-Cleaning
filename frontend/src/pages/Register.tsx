import { useState } from "react";
import { register } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, UserPlus, Loader2, AlertCircle, Eye, EyeOff, Sparkles, CheckCircle } from "lucide-react";
import bgVideo from "../assets/greenworld.mp4";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.username || !form.email || !form.password)
      return "All fields are required";
    if (!form.email.includes("@")) return "Invalid email address";
    if (form.password.length < 8)
      return "Password must be at least 8 characters";
    return "";
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);

    setError("");
    setLoading(true);

    try {
      await register(form);
      navigate("/login");
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    const { password } = form;
    if (!password) return { strength: 0, label: "", color: "" };
    if (password.length < 6) return { strength: 25, label: "Weak", color: "#ef4444" };
    if (password.length < 8) return { strength: 50, label: "Fair", color: "#f59e0b" };
    if (password.length < 12) return { strength: 75, label: "Good", color: "#7EF863" };
    return { strength: 100, label: "Strong", color: "#22c55e" };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover scale-105"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-emerald-900/30"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#7EF863]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Register Card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#7EF863] rounded-2xl mb-4 shadow-lg shadow-[#7EF863]/30">
            <Sparkles className="text-black" size={32} />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Create Account</h1>
          <p className="text-slate-400 mt-2">Join us and start cleaning your data</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl"
        >
          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6">
              <AlertCircle size={18} />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Username Input */}
          <div className="mb-5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                type="text"
                name="username"
                placeholder="Choose a username"
                className="w-full pl-12 pr-4 py-4 bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#7EF863] focus:ring-2 focus:ring-[#7EF863]/20 transition-all"
                onChange={handleChange}
                value={form.username}
                required
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="mb-5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full pl-12 pr-4 py-4 bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#7EF863] focus:ring-2 focus:ring-[#7EF863]/20 transition-all"
                onChange={handleChange}
                value={form.email}
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                className="w-full pl-12 pr-12 py-4 bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#7EF863] focus:ring-2 focus:ring-[#7EF863]/20 transition-all"
                onChange={handleChange}
                value={form.password}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#7EF863] transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Password Strength Indicator */}
          {form.password && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Password Strength</span>
                <span className="text-[10px] font-bold" style={{ color: passwordStrength.color }}>
                  {passwordStrength.label}
                </span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${passwordStrength.strength}%`,
                    background: passwordStrength.color,
                  }}
                />
              </div>
            </div>
          )}

          {/* Password Requirements */}
          <div className="mb-6 space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <CheckCircle 
                size={14} 
                className={form.password.length >= 8 ? "text-[#7EF863]" : "text-slate-600"} 
              />
              <span className={form.password.length >= 8 ? "text-slate-300" : "text-slate-600"}>
                At least 8 characters
              </span>
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#7EF863] hover:bg-[#6ae052] text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#7EF863]/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                <UserPlus size={20} />
                Create Account
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/10"></div>
            <span className="text-xs text-slate-500">OR</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-slate-400 text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#7EF863] hover:text-[#6ae052] font-bold transition-colors hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-slate-600 text-xs mt-6">
          © 2026 DataClean Pro. All rights reserved.
        </p>
      </div>
    </div>
  );
}
