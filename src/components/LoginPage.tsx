import { useState } from "react";
import { Eye, EyeOff, AlertTriangle } from "lucide-react";

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    setTimeout(() => {
      setIsLoading(false);
      if (credentials.username === "admin" && credentials.password === "Astrikos2026") {
        onLogin();
      } else {
        setError("Invalid credentials. Please check your username and password.");
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
      <div className="relative z-10 w-full max-w-md mx-4 flex flex-col items-center">
        {/* Dell Technologies logo - just above the login card */}
        <img
          src="/dell_technologies-logo.png"
          alt="Dell Technologies"
          className="h-24 w-auto mb-6"
        />

        <div className="w-full bg-slate-800/75 backdrop-blur-md border border-blue-500/20 rounded-2xl shadow-2xl p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white">Food Manufacturing CCOC</h1>
            <p className="text-sm text-slate-400 uppercase tracking-wide mt-2">
              Command & Control Operations Center
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-blue-300 text-xs font-semibold mb-2 uppercase tracking-wide">
                User ID
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials((p) => ({ ...p, username: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-900/60 border border-blue-500/25 rounded-lg text-white placeholder-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 outline-none transition-all"
                placeholder="Enter user ID"
                required
              />
            </div>

            <div>
              <label className="block text-blue-300 text-xs font-semibold mb-2 uppercase tracking-wide">
                Access Code
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={credentials.password}
                  onChange={(e) => setCredentials((p) => ({ ...p, password: e.target.value }))}
                  className="w-full px-4 py-3 pr-12 bg-slate-900/60 border border-blue-500/25 rounded-lg text-white placeholder-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 outline-none transition-all"
                  placeholder="Enter access code"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-500/15 border border-red-500/30 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span className="text-red-300 text-sm">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold rounded-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Authenticating..." : "Access System"}
            </button>
          </form>
        </div>
      </div>

      {/* Powered by Astrikos - bottom left */}
      <div className="absolute bottom-6 left-8 z-20 flex items-center gap-2">
        <span className="text-xs text-slate-400">Powered by</span>
        <img src="/Astrikos Logo Transparent perfect.png" alt="Astrikos" className="h-6 w-auto" />
      </div>
    </div>
  );
}
