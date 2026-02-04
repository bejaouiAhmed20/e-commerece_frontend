import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <div className="text-9xl font-bold text-gray-800 opacity-10 mb-4">404</div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Page Not Found</h1>
          <p className="text-xl text-gray-600 mb-8">
            Oops! The page you're looking for seems to have wandered off into the digital void.
          </p>
        </div>
        
        <div className="space-y-6">
          <p className="text-gray-500">
            Don't worry, even the best explorers get lost sometimes. Let's get you back on track:
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              Go Back
            </button>
          </div>
          
          <div className="pt-8 border-t border-gray-200">
            <p className="text-gray-500 text-sm">
              If you believe this is an error, please{" "}
              <a href="mailto:support@example.com" className="text-blue-600 hover:text-blue-700 underline">
                contact support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}