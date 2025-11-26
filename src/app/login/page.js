import React from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-8">
        <h2 className="text-center text-xl font-semibold mb-6">Log in with</h2>

        {/* Social Login Buttons */}
        <div className="flex justify-between gap-4 mb-4">
          <button className="flex-1 flex items-center justify-center gap-2 border rounded-lg py-2 hover:bg-gray-50">
            <FcGoogle className="w-5 h-5" />
            Google
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 border rounded-lg py-2 hover:bg-gray-50">
            <FaApple className="w-5 h-5" />
            Apple
          </button>
        </div>

        <div className="flex items-center my-4">
          <span className="flex-1 h-px bg-gray-300"></span>
          <span className="px-3 text-gray-500 text-sm">or</span>
          <span className="flex-1 h-px bg-gray-300"></span>
        </div>

        {/* Email Input */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Email address</label>
          <input
            type="email"
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            placeholder="Email address"
          />
        </div>

        {/* Password Input */}
        <div className="mb-2">
          <label className="block text-sm mb-1">Password</label>
          <input
            type="password"
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Password"
          />
        </div>

        <div className="text-right mb-4">
          <Link href="#" className="text-sm text-blue-900 hover:underline">
            Forgot password?
          </Link>
        </div>

        {/* Login Button */}
        <button className="w-full bg-blue-900 text-white py-2 rounded-lg hover:bg-blue-900 transition">
          Log In
        </button>

        <p className="text-center text-sm mt-4">
          Don't have an account? {" "}
          <Link href="#" className="text-blue-900 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}