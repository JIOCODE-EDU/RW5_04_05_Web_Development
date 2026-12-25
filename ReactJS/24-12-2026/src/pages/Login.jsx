
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);

    // Integrate your login API here.
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center p-4 sm:p-6">

      <div className="w-full max-w-6xl bg-white border border-[#e8e1d9] rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT SIDE - BRAND & PRODUCT */}
        <div className="hidden lg:flex flex-col justify-between bg-[#f3eee8] p-10 xl:p-14">

          {/* LOGO */}
          <div>
            <a href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-[#006b5e] rounded-lg flex items-center justify-center text-white font-bold">
                M
              </div>

              <span className="text-xl font-bold tracking-tight">
                MonoVolt
              </span>
            </a>

            {/* HEADING */}
            <div className="mt-20">
              <span className="text-xs font-semibold text-[#006b5e] bg-white px-3 py-2 rounded-full">
                PREMIUM TECH COLLECTION
              </span>

              <h1 className="text-5xl font-bold leading-tight mt-7 text-[#202523]">
                Technology
                <br />
                that inspires.
                <br />
                <span className="text-[#007768]">
                  Creativity that
                  <br />
                  performs.
                </span>
              </h1>

              <p className="text-gray-500 leading-7 mt-5 max-w-md">
                Discover premium keyboards, audio devices and
                accessories designed to elevate your everyday
                workspace experience.
              </p>
            </div>
          </div>

          {/* FEATURED PRODUCT */}
          <div className="mt-12">
            <div className="bg-white rounded-xl border border-[#e7e0d8] p-5">

              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-[#006b5e]">
                  FEATURED PRODUCT
                </span>

                <span className="text-xs bg-[#fff0dc] text-[#a75b16] px-2 py-1 rounded">
                  SAVE 15%
                </span>
              </div>

              <div className="h-52 bg-[#f4eeea] rounded-lg my-4 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=900"
                  alt="Mechanical keyboard"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg">
                    MV-65 Mechanical
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Premium tactile keyboard
                  </p>
                </div>

                <p className="font-bold">$219.00</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-8">
            © 2026 MonoVolt. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

          <div className="w-full max-w-md">

            {/* MOBILE LOGO */}
            <a href="/" className="flex items-center gap-2 mb-12 lg:hidden">
              <div className="w-9 h-9 bg-[#006b5e] rounded-lg flex items-center justify-center text-white font-bold">
                M
              </div>

              <span className="text-xl font-bold">
                MonoVolt
              </span>
            </a>

            {/* LOGIN TITLE */}
            <div className="mb-8">
              <span className="text-xs uppercase tracking-widest font-bold text-[#007768]">
                Welcome Back
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-[#202523]">
                Sign in to your account
              </h2>

              <p className="text-sm text-gray-500 mt-3 leading-6">
                Welcome back! Please enter your details to
                access your MonoVolt account.
              </p>
            </div>

            {/* GOOGLE LOGIN */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 border border-[#deded9] rounded-lg py-3 hover:bg-[#faf9f7] transition font-medium text-sm"
            >
              <svg viewBox="0 0 48 48" className="w-5 h-5">
                <path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.5 9.5 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.9z"/>
                <path fill="#4CAF50" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44z"/>
                <path fill="#1976D2" d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8l6.8-5.2z"/>
                <path fill="#E53935" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.2c1.6-4.8 6.1-8.2 11.4-8.2z"/>
              </svg>

              Continue with Google
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-4 my-7">
              <div className="flex-1 h-px bg-[#e9e5df]" />
              <span className="text-xs text-gray-400">
                OR CONTINUE WITH EMAIL
              </span>
              <div className="flex-1 h-px bg-[#e9e5df]" />
            </div>

            {/* FORM */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full px-4 py-3.5 border border-[#deded9] rounded-lg outline-none focus:border-[#007768] focus:ring-2 focus:ring-[#007768]/10 transition text-sm"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold">
                    Password
                  </label>

                  <a
                    href="/forgot-password"
                    className="text-xs font-semibold text-[#007768] hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-3.5 pr-16 border border-[#deded9] rounded-lg outline-none focus:border-[#007768] focus:ring-2 focus:ring-[#007768]/10 transition text-sm"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-[#007768]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* REMEMBER ME */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 accent-[#006b5e]"
                  />
                  Remember me
                </label>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="w-full bg-[#006b5e] hover:bg-[#00584e] text-white font-semibold py-3.5 rounded-lg transition shadow-sm"
              >
                Sign In
              </button>
            </form>

            {/* REGISTER LINK */}
            <p className="text-center text-sm text-gray-500 mt-8">
              Don't have an account?

              <NavLink
                to="/register"
                className="ml-2 font-bold text-[#007768] hover:underline"
              >
                Create Account
              </NavLink>
            </p>

            {/* FOOTER */}
            <div className="border-t border-[#eeeae4] mt-9 pt-5">
              <p className="text-xs text-gray-400 text-center">
                Secure Login · Privacy Protected · MonoVolt Store
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
