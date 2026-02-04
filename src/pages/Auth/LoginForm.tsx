import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Clear error when user starts typing
  useEffect(() => {
    if (error) {
      setError("");
    }
  }, [email, password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login(email, password);
      // Redirect to previous page or home
      const from = (location.state as any)?.from?.pathname || "/";
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
      // Focus on email field for accessibility
      document.getElementById("email")?.focus();
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLoading = loading || isSubmitting;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 px-4 py-8">
      <div className="w-full max-w-md animate-fade-in">
        {/* Card Container */}
        <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-center">
            <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
            <p className="text-blue-100 mt-2">Sign in to your account</p>
          </div>

          {/* Card Content */}
          <div className="p-8">
            {/* Error Message */}
            {error && (
              <div 
                className="mb-6 p-4 bg-red-900/50 border border-red-700 rounded-lg flex items-start gap-3 animate-shake"
                role="alert"
                aria-live="assertive"
              >
                <svg 
                  className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
                    clipRule="evenodd" 
                  />
                </svg>
                <p className="text-red-200 text-sm flex-1">{error}</p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Email Field */}
              <div className="space-y-2">
                <label 
                  htmlFor="email" 
                  className="block text-sm font-medium text-gray-300"
                >
                  Email Address
                  <span className="text-red-400 ml-1" aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value.trim())}
                    required
                    disabled={isLoading}
                    autoComplete="email"
                    className="w-full p-3.5 bg-gray-900 text-white rounded-lg border border-gray-700 
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none
                             disabled:bg-gray-800 disabled:cursor-not-allowed
                             transition-all duration-200 placeholder:text-gray-500"
                    placeholder="you@example.com"
                    aria-describedby="email-required"
                    aria-invalid={!!error}
                  />
                  <div className="absolute right-3 top-3.5 text-gray-500" aria-hidden="true">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                </div>
                <p id="email-required" className="sr-only">Required field</p>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label 
                    htmlFor="password" 
                    className="block text-sm font-medium text-gray-300"
                  >
                    Password
                    <span className="text-red-400 ml-1" aria-hidden="true">*</span>
                  </label>
                  <Link 
                    to="/forgot-password" 
                    className="text-sm text-blue-400 hover:text-blue-300 transition-colors 
                             focus:outline-none focus:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  autoComplete="current-password"
                  className="w-full p-3.5 bg-gray-900 text-white rounded-lg border border-gray-700 
                           focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none
                           disabled:bg-gray-800 disabled:cursor-not-allowed
                           transition-all duration-200 placeholder:text-gray-500"
                  placeholder="••••••••"
                  aria-describedby="password-required"
                  aria-invalid={!!error}
                />
                <p id="password-required" className="sr-only">Required field</p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
                         disabled:from-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed
                         text-white p-4 rounded-lg font-semibold transition-all duration-200
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800
                         transform hover:scale-[1.02] disabled:transform-none"
                aria-busy={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg 
                      className="w-5 h-5 animate-spin" 
                      fill="none" 
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Signing In...
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="mt-8 flex items-center">
              <div className="flex-1 border-t border-gray-700"></div>
              <span className="px-4 text-sm text-gray-500">OR</span>
              <div className="flex-1 border-t border-gray-700"></div>
            </div>

            {/* Registration Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-400">
                Don't have an account?{" "}
                <Link 
                  to="/register" 
                  className="text-blue-400 hover:text-blue-300 font-semibold transition-colors 
                           focus:outline-none focus:underline focus:text-blue-300"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Demo Credentials Hint */}
        <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400 text-center">
            <span className="font-medium">Demo:</span> Try{" "}
            <span className="text-blue-300">demo@example.com</span> /{" "}
            <span className="text-blue-300">demo123</span>
          </p>
        </div>
      </div>
    </main>
  );
}