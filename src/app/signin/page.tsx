"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import SocialAuthButtons from "@/components/SocialAuthButtons";

const INPUT_CLASSES =
  "w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#0f8a42] focus:bg-white transition-all";

export default function SignInPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const email = String(formData.get("email") ?? "");
      const password = String(formData.get("password") ?? "");

      const { data, error } = await authClient.signIn.email({
        email,
        password,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Sign in failed");
        return;
      }

      if (data) {
        toast.success("Sign in successful!");
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7f5] flex flex-col items-center justify-center p-4">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Sign in
        </h1>
        <p className="text-xs text-gray-500 mt-2 max-w-sm">
          বিস্তারিত দাম, বাজার তুলনা ও প্রোফাইল দেখতে অ্যাকাউন্টে ঢুকুন।
        </p>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="signin-email"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Email
            </label>
            <input
              id="signin-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className={INPUT_CLASSES}
            />
          </div>

          <div>
            <label
              htmlFor="signin-password"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Password
            </label>
            <input
              id="signin-password"
              name="password"
              type="password"
              required
              placeholder="At least 8 characters"
              className={INPUT_CLASSES}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0f8a42] hover:bg-[#0c7337] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl shadow-sm hover:shadow transition-all text-sm mt-2 cursor-pointer"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="relative flex items-center justify-center my-4">
          <div className="border-t border-gray-100 w-full" />
          <span className="bg-white px-3 text-xs text-gray-400 absolute">
            or
          </span>
        </div>

        <SocialAuthButtons />

        <p className="text-center text-xs text-gray-500 pt-2">
          অ্যাকাউন্ট নেই? সাইন আপ করুন -{" "}
          <Link
            href="/signup"
            className="text-[#0f8a42] font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>

      <Link
        href="/"
        className="text-xs text-gray-500 hover:text-gray-800 transition-colors mt-6 flex items-center gap-1 font-medium"
      >
        ← Return to home page
      </Link>
    </div>
  );
}
