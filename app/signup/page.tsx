"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { useAuth } from "../context/AuthContext";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const router = useRouter();
  const { signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await signUp(email, password, fullName);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
      // Redirect after a short delay
      setTimeout(() => {
        router.push("/");
      }, 2000);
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
            Create Account
          </h1>
          <p className={`${libre.className} text-center text-[#181818]/70 mb-6`}>
            Join Notif to start creating beautiful wedding stationery
          </p>

          {success ? (
            <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6">
              <p className={`${libre.className} text-green-800 text-sm text-center`}>
                Account created successfully! Redirecting...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                  <p className={`${libre.className} text-red-800 text-sm`}>{error}</p>
                </div>
              )}

              <div>
                <label className={`${libre.className} block text-sm font-medium text-[#181818] mb-1`}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                  placeholder="John Doe"
                />
              </div>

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
                  minLength={6}
                />
                <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
                  Must be at least 6 characters
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`${libre.className} w-full bg-[#2F3A2E] text-white py-3 rounded-md hover:bg-[#3b4a3b] transition disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </button>
            </form>
          )}

          <p className={`${libre.className} text-center text-sm text-[#181818]/70 mt-6`}>
            Already have an account?{" "}
            <Link href="/login" className="text-[#2F3A2E] hover:underline font-medium">
              Sign in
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