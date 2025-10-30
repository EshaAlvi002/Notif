"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { useAuth } from "../context/AuthContext";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();

  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push(redirect);
    }
  };

  return (
    <main className="bg-[#F8F6F2] min-h-screen flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/">
            <img src="/logo.png" alt="Notif" className="h-16 mx-auto" />
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className={`${gilda.className} text-3xl text-center text-[#181818] mb-2`}>
            Welcome Back
          </h1>
          <p className={`${libre.className} text-center text-[#181818]/70 mb-6`}>
            Sign in to your account to continue
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <p className={`${libre.className} text-red-800 text-sm`}>{error}</p>
              </div>
            )}

            <div>
              <label className={`${libre.className} block text-sm font-medium text-[#181818] mb-1`}>
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className={`${libre.className} block text-sm font-medium text-[#181818] mb-1`}>
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-[#DDD]" />
                <span className={`${libre.className} ml-2 text-sm text-[#181818]/70`}>
                  Remember me
                </span>
              </label>
              <Link href="/forgot-password" className={`${libre.className} text-sm text-[#2F3A2E] hover:underline`}>
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`${libre.className} w-full bg-[#2F3A2E] text-white py-3 rounded-md hover:bg-[#3b4a3b] transition disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className={`${libre.className} text-center text-sm text-[#181818]/70 mt-6`}>
            Don't have an account?{" "}
            <Link href="/signup" className="text-[#2F3A2E] hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </div>

        {/* Back to home */}
        <div className="text-center mt-6">
          <Link href="/" className={`${libre.className} text-sm text-[#181818]/70 hover:text-[#181818]`}>
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}