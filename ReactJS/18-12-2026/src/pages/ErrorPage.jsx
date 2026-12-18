
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const errorData = {
  404: {
    code: "404",
    title: "Page Not Found",
    description:
      "Oops! The page you're looking for doesn't exist or may have been moved.",
    label: "PAGE NOT FOUND",
    icon: "🔍",
    primary: "Back to Home",
    secondary: "Explore Products",
  },
  500: {
    code: "500",
    title: "Internal Server Error",
    description:
      "Something went wrong on our end. Our team is working to fix the issue.",
    label: "SERVER ERROR",
    icon: "⚙️",
    primary: "Try Again",
    secondary: "Back to Home",
  },
  403: {
    code: "403",
    title: "Access Forbidden",
    description:
      "You don't have permission to access this page. Please sign in with an authorized account.",
    label: "ACCESS DENIED",
    icon: "🔒",
    primary: "Go to Login",
    secondary: "Back to Home",
  },
  503: {
    code: "503",
    title: "Service Unavailable",
    description:
      "We're currently performing maintenance. Please come back in a little while.",
    label: "MAINTENANCE MODE",
    icon: "🛠️",
    primary: "Try Again",
    secondary: "Back to Home",
  },
};

export default function ErrorPage({ statusCode = 404 }) {
  const navigate = useNavigate();

  const error = errorData[statusCode] || errorData[404];

  const handlePrimary = () => {
    if (statusCode === 500 || statusCode === 503) {
      window.location.reload();
    } else if (statusCode === 403) {
      navigate("/login");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-[#202523] flex flex-col">

      {/* ERROR CONTENT */}
      <main className="flex-1 flex items-center justify-center px-5 py-16">

        <div className="w-full max-w-3xl text-center">

          {/* ERROR LABEL */}
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#007768] bg-white border border-[#e8e1d9] px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-[#006b5e] rounded-full" />
            {error.label}
          </span>

          {/* ERROR ICON */}
          <div className="relative mx-auto mt-10 w-64 h-56 sm:w-80 sm:h-64 bg-[#f0eae2] rounded-[40px] flex items-center justify-center overflow-hidden">

            <div className="absolute w-48 h-48 rounded-full border border-[#ded5ca]" />

            <div className="absolute w-36 h-36 rounded-full border border-[#ded5ca]" />

            <div className="relative z-10 text-center">
              <span className="text-7xl sm:text-8xl block">
                {error.icon}
              </span>

              <p className="text-5xl sm:text-6xl font-black tracking-tight text-[#006b5e] mt-3">
                {error.code}
              </p>
            </div>

            <div className="absolute top-7 right-9 w-3 h-3 bg-[#006b5e] rounded-full" />
            <div className="absolute bottom-9 left-9 w-5 h-5 bg-[#d6a66c] rounded-full" />
          </div>

          {/* ERROR TEXT */}
          <div className="mt-9">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              {error.title}
            </h1>

            <p className="text-sm sm:text-base text-gray-500 leading-7 max-w-lg mx-auto mt-4">
              {error.description}
            </p>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9">

            <button
              onClick={handlePrimary}
              className="w-full sm:w-auto min-w-44 bg-[#006b5e] hover:bg-[#00584e] text-white px-7 py-3.5 rounded-lg font-semibold text-sm transition shadow-sm"
            >
              {error.primary} →
            </button>

            <Link
              to={statusCode === 404 ? "/products" : "/"}
              className="w-full sm:w-auto min-w-44 border border-[#dcd7d0] bg-white hover:bg-[#f4f0ea] text-[#202523] px-7 py-3.5 rounded-lg font-semibold text-sm transition"
            >
              {error.secondary}
            </Link>
          </div>

          {/* SUPPORT */}
          <div className="mt-12 border-t border-[#e7e0d8] pt-7">
            <p className="text-sm text-gray-500">
              Need assistance? Our support team is here to help.
            </p>

            <Link
              to="/contact"
              className="inline-block text-sm font-bold text-[#007768] mt-2 hover:underline"
            >
              Contact Support
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}
