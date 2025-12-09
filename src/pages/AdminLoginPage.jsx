import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Lock, MapPin, Sparkles } from "lucide-react";

export default function AdminLoginPage() {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#fafafa] overflow-hidden">
      <ul className="particles">
        {Array.from({ length: 15 }).map((_, i) => (
          <li key={i}></li>
        ))}
      </ul>

      <motion.div
        className="absolute top-[-90px] right-[-80px] w-[260px] h-[260px] bg-yellow-300 rounded-full opacity-40"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      ></motion.div>

      <motion.div
        className="absolute bottom-[-90px] left-[-80px] w-[260px] h-[260px] bg-yellow-300 rounded-full opacity-40"
        animate={{ scale: [1.1, 1, 1.2] }}
        transition={{ duration: 7, repeat: Infinity }}
      ></motion.div>

      <motion.div
        className="absolute right-12 bottom-24 text-yellow-500"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Sparkles size={38} />
      </motion.div>

      <motion.div
        className="absolute left-14 bottom-32 text-yellow-500"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <MapPin size={40} strokeWidth={1.3} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md px-10 py-12 rounded-3xl bg-white shadow-2xl border border-gray-200"
        style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}
      >
        <h1 className="text-center text-3xl font-extrabold text-gray-900 mb-2">
          Welcome Back 👋
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Login to access your dashboard
        </p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="email"
              placeholder="Email address"
              required
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-100 text-gray-800 border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400 transition outline-none"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-100 text-gray-800 border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400 transition outline-none"
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center px-4 py-3 text-lg font-semibold rounded-xl transition duration-300 shadow-md ${
              loading
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-gray-900 hover:scale-[1.03]"
            }`}
            whileHover={{ scale: loading ? 1 : 1.03 }}
            whileTap={{ scale: loading ? 1 : 0.97 }}
          >
            {loading ? (
              <svg
                className="animate-spin h-6 w-6 text-gray-900"
                viewBox="0 0 24 24"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="opacity-25"
                />
                <path
                  fill="currentColor"
                  className="opacity-75"
                  d="M4 12a8 8 0 018-8V0C5.3 0 0 5.3 0 12h4zm2 5.3A8 8 0 014 12H0c0 3 1.1 6 3 8l3-2.7z"
                />
              </svg>
            ) : (
              <>
                Login
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </motion.button>
        </form>

        <p className="text-center text-gray-700 mt-6">
          Don’t have an account?
          <span className="text-yellow-600 font-semibold ml-1 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </motion.div>

      <style>{`
        .particles {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }
        .particles li {
          position: absolute;
          list-style: none;
          width: 8px; height: 8px;
          background: rgba(255, 215, 0, 0.5);
          bottom: -120px;
          border-radius: 50%;
          animation: floatUp 10s infinite linear;
        }
        .particles li:nth-child(3n) {
          width: 12px; height: 12px;
          animation-duration: 14s;
        }
        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 0.4; }
          100% { transform: translateY(-1000px); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
