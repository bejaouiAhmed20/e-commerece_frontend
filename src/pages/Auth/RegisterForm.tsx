import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function RegisterForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Clear errors when user starts typing
  useEffect(() => {
    if (error || Object.keys(validationErrors).length > 0) {
      setError("");
      setValidationErrors({});
    }
  }, [fullName, email, password, confirmPassword]);

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      errors.email = "Please enter a valid email address";
    }

    // Full name validation
    if (fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setValidationErrors({});

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      // Focus on first error field
      const firstError = Object.keys(errors)[0];
      document.getElementById(firstError)?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      await register(fullName, email, password);
      // Redirect to previous page or home
      const from = (location.state as any)?.from?.pathname || "/";
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
      // Focus on email field for accessibility
      document.getElementById("email")?.focus();
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLoading = loading || isSubmitting;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 px-4 py-8">
      <div className="w-full max-w-lg animate-fade-in">
        {/* Card Container */}
        <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-center">
            <h1 className="text-3xl font-bold text-white">Create Account</h1>
            <p className="text-green-100 mt-2">Join our community today</p>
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

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Two-column layout for larger screens */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name Field */}
                <div className="space-y-2">
                  <label 
                    htmlFor="fullName" 
                    className="block text-sm font-medium text-gray-300"
                  >
                    Full Name
                    <span className="text-red-400 ml-1" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value.trimStart())}
                      required
                      disabled={isLoading}
                      autoComplete="name"
                      className="w-full p-3.5 bg-gray-900 text-white rounded-lg border 
                               ${validationErrors.fullName ? 'border-red-500' : 'border-gray-700'}
                               focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none
                               disabled:bg-gray-800 disabled:cursor-not-allowed
                               transition-all duration-200 placeholder:text-gray-500"
                      placeholder="John Doe"
                      aria-describedby={validationErrors.fullName ? "fullName-error" : "fullName-required"}
                      aria-invalid={!!validationErrors.fullName}
                    />
                    <div className="absolute right-3 top-3.5 text-gray-500" aria-hidden="true">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  {validationErrors.fullName && (
                    <p id="fullName-error" className="text-sm text-red-400 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {validationErrors.fullName}
                    </p>
                  )}
                  <p id="fullName-required" className="sr-only">Required field</p>
                </div>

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
                      className="w-full p-3.5 bg-gray-900 text-white rounded-lg border 
                               ${validationErrors.email ? 'border-red-500' : 'border-gray-700'}
                               focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none
                               disabled:bg-gray-800 disabled:cursor-not-allowed
                               transition-all duration-200 placeholder:text-gray-500"
                      placeholder="you@example.com"
                      aria-describedby={validationErrors.email ? "email-error" : "email-required"}
                      aria-invalid={!!validationErrors.email}
                    />
                    <div className="absolute right-3 top-3.5 text-gray-500" aria-hidden="true">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                  </div>
                  {validationErrors.email && (
                    <p id="email-error" className="text-sm text-red-400 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {validationErrors.email}
                    </p>
                  )}
                  <p id="email-required" className="sr-only">Required field</p>
                </div>
              </div>

              {/* Password Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Password Field */}
                <div className="space-y-2">
                  <label 
                    htmlFor="password" 
                    className="block text-sm font-medium text-gray-300"
                  >
                    Password
                    <span className="text-red-400 ml-1" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={isLoading}
                      autoComplete="new-password"
                      className="w-full p-3.5 bg-gray-900 text-white rounded-lg border 
                               ${validationErrors.password ? 'border-red-500' : 'border-gray-700'}
                               focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none
                               disabled:bg-gray-800 disabled:cursor-not-allowed
                               transition-all duration-200 placeholder:text-gray-500"
                      placeholder="••••••••"
                      aria-describedby={validationErrors.password ? "password-error" : "password-required"}
                      aria-invalid={!!validationErrors.password}
                    />
                    <div className="absolute right-3 top-3.5 text-gray-500" aria-hidden="true">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  {validationErrors.password && (
                    <p id="password-error" className="text-sm text-red-400 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {validationErrors.password}
                    </p>
                  )}
                  <p id="password-required" className="sr-only">Required field</p>
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-2">
                  <label 
                    htmlFor="confirmPassword" 
                    className="block text-sm font-medium text-gray-300"
                  >
                    Confirm Password
                    <span className="text-red-400 ml-1" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      id="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      disabled={isLoading}
                      autoComplete="new-password"
                      className="w-full p-3.5 bg-gray-900 text-white rounded-lg border 
                               ${validationErrors.confirmPassword ? 'border-red-500' : 'border-gray-700'}
                               focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none
                               disabled:bg-gray-800 disabled:cursor-not-allowed
                               transition-all duration-200 placeholder:text-gray-500"
                      placeholder="••••••••"
                      aria-describedby={validationErrors.confirmPassword ? "confirmPassword-error" : "confirmPassword-required"}
                      aria-invalid={!!validationErrors.confirmPassword}
                    />
                    <div className="absolute right-3 top-3.5 text-gray-500" aria-hidden="true">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  {validationErrors.confirmPassword && (
                    <p id="confirmPassword-error" className="text-sm text-red-400 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {validationErrors.confirmPassword}
                    </p>
                  )}
                  <p id="confirmPassword-required" className="sr-only">Required field</p>
                </div>
              </div>

              {/* Password Requirements */}
              <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Password Requirements:</h3>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li className={`flex items-center gap-2 ${password.length >= 6 ? 'text-green-400' : ''}`}>
                    <svg className={`w-4 h-4 ${password.length >= 6 ? 'text-green-400' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 20 20">
                      {password.length >= 6 ? (
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      ) : (
                        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
                      )}
                    </svg>
                    At least 6 characters
                  </li>
                  <li className={`flex items-center gap-2 ${password === confirmPassword && confirmPassword ? 'text-green-400' : ''}`}>
                    <svg className={`w-4 h-4 ${password === confirmPassword && confirmPassword ? 'text-green-400' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 20 20">
                      {password === confirmPassword && confirmPassword ? (
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      ) : (
                        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
                      )}
                    </svg>
                    Passwords match
                  </li>
                </ul>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 
                         disabled:from-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed
                         text-white p-4 rounded-lg font-semibold transition-all duration-200
                         focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800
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
                    Creating Account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="mt-8 flex items-center">
              <div className="flex-1 border-t border-gray-700"></div>
              <span className="px-4 text-sm text-gray-500">Already have an account?</span>
              <div className="flex-1 border-t border-gray-700"></div>
            </div>

            {/* Login Link */}
            <div className="mt-8 text-center">
              <Link 
                to="/login" 
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold transition-colors 
                         focus:outline-none focus:underline focus:text-blue-300 px-4 py-2 rounded-lg hover:bg-gray-900/50"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Back to Login
              </Link>
            </div>
          </div>
        </div>

        {/* Terms Hint */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            By creating an account, you agree to our{" "}
            <a href="/terms" className="text-green-400 hover:text-green-300 underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" className="text-green-400 hover:text-green-300 underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}