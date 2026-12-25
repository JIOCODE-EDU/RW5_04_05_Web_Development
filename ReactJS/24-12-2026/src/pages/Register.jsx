
import React, { useState } from "react";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Registration Data:", formData);

    // Connect your registration API here.
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center p-4 sm:p-6">

      <div className="w-full max-w-6xl bg-white border border-[#e8e1d9] rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT SIDE - BRAND SECTION */}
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

            {/* MAIN CONTENT */}
            <div className="mt-16">
              <span className="inline-block text-xs font-semibold text-[#006b5e] bg-white px-3 py-2 rounded-full">
                JOIN THE MONOVOLT COMMUNITY
              </span>

              <h1 className="text-5xl font-bold leading-tight mt-7 text-[#202523]">
                Create your
                <br />
                account.
                <br />
                <span className="text-[#007768]">
                  Discover more.
                </span>
              </h1>

              <p className="text-gray-500 leading-7 mt-5 max-w-md">
                Join our community and explore thoughtfully
                designed technology, premium accessories,
                and a better shopping experience.
              </p>
            </div>
          </div>

          {/* PRODUCT SHOWCASE */}
          <div className="mt-10">

            <div className="bg-white rounded-xl border border-[#e7e0d8] p-5">

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#006b5e]">
                  EXPLORE OUR COLLECTION
                </span>

                <span className="text-xs bg-[#e9f4ee] text-[#006b5e] px-3 py-1 rounded-full">
                  PREMIUM
                </span>
              </div>

              <div className="h-52 bg-[#f4eeea] rounded-lg my-4 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1527814050087-3793815479db?w=900"
                  alt="Premium computer accessories"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">
                    Designed for Everyday
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Technology meets simplicity.
                  </p>
                </div>

                <span className="text-[#006b5e] text-xl">↗</span>
              </div>
            </div>

          </div>

          <p className="text-xs text-gray-400 mt-8">
            © 2026 MonoVolt. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE - REGISTER FORM */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">

          <div className="w-full max-w-md">

            {/* MOBILE LOGO */}
            <a href="/" className="flex items-center gap-2 mb-8 lg:hidden">
              <div className="w-9 h-9 bg-[#006b5e] rounded-lg flex items-center justify-center text-white font-bold">
                M
              </div>

              <span className="text-xl font-bold">
                MonoVolt
              </span>
            </a>

            {/* HEADING */}
            <div className="mb-7">
              <span className="text-xs uppercase tracking-widest font-bold text-[#007768]">
                GET STARTED
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-[#202523]">
                Create an account
              </h2>

              <p className="text-sm text-gray-500 mt-3 leading-6">
                Fill in your details below to create your
                MonoVolt account.
              </p>
            </div>

            {/* GOOGLE REGISTER */}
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

              Sign up with Google
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-[#e9e5df]" />

              <span className="text-xs text-gray-400">
                OR REGISTER WITH EMAIL
              </span>

              <div className="flex-1 h-px bg-[#e9e5df]" />
            </div>

            {/* REGISTER FORM */}
            <form onSubmit={handleRegister} className="space-y-4">

              {/* FULL NAME */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="w-full px-4 py-3 border border-[#deded9] rounded-lg outline-none focus:border-[#007768] focus:ring-2 focus:ring-[#007768]/10 transition text-sm"
                />
              </div>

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
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="w-full px-4 py-3 border border-[#deded9] rounded-lg outline-none focus:border-[#007768] focus:ring-2 focus:ring-[#007768]/10 transition text-sm"
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  autoComplete="tel"
                  className="w-full px-4 py-3 border border-[#deded9] rounded-lg outline-none focus:border-[#007768] focus:ring-2 focus:ring-[#007768]/10 transition text-sm"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className="w-full px-4 py-3 pr-16 border border-[#deded9] rounded-lg outline-none focus:border-[#007768] focus:ring-2 focus:ring-[#007768]/10 transition text-sm"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-[#007768]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Use at least 8 characters.
                </p>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className="w-full px-4 py-3 pr-16 border border-[#deded9] rounded-lg outline-none focus:border-[#007768] focus:ring-2 focus:ring-[#007768]/10 transition text-sm"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-[#007768]"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* TERMS */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="w-4 h-4 mt-1 accent-[#006b5e]"
                />

                <label htmlFor="terms" className="text-xs text-gray-500 leading-5">
                  I agree to the{" "}
                  <a href="/terms" className="font-semibold text-[#007768] hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="font-semibold text-[#007768] hover:underline">
                    Privacy Policy
                  </a>.
                </label>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full bg-[#006b5e] hover:bg-[#00584e] text-white font-semibold py-3.5 rounded-lg transition shadow-sm"
              >
                Create Account
              </button>
            </form>

            {/* LOGIN LINK */}
            <p className="text-center text-sm text-gray-500 mt-7">
              Already have an account?

              <a
                href="/login"
                className="ml-2 font-bold text-[#007768] hover:underline"
              >
                Sign In
              </a>
            </p>

            {/* FOOTER */}
            <div className="border-t border-[#eeeae4] mt-7 pt-5">
              <p className="text-xs text-gray-400 text-center">
                Secure Registration · MonoVolt Store
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
