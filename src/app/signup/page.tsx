"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import SocialAuthButtons from "@/components/SocialAuthButtons";

const INPUT_CLASSES =
  "w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#0f8a42] focus:bg-white transition-all";

export default function SignUpPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      toast.error("পাসওয়ার্ড মিলছে না। আবার চেক করুন।");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Registration failed");
        return;
      }

      toast.success("অ্যাকাউন্ট তৈরি হয়েছে!");
      router.push("/");
      router.refresh();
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
          অ্যাকাউন্ট তৈরি করুন
        </h1>
        <p className="text-xs text-gray-500 mt-2 max-w-sm">
          বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
        </p>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="signup-name"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              নাম
            </label>
            <input
              id="signup-name"
              name="name"
              type="text"
              required
              placeholder="আপনার নাম"
              className={INPUT_CLASSES}
            />
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              ইমেইল
            </label>
            <input
              id="signup-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className={INPUT_CLASSES}
            />
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              পাসওয়ার্ড
            </label>
            <input
              id="signup-password"
              name="password"
              type="password"
              required
              minLength={8}
              placeholder="কমপক্ষে ৮ অক্ষর"
              className={INPUT_CLASSES}
            />
          </div>

          <div>
            <label
              htmlFor="signup-confirm-password"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              পাসওয়ার্ড নিশ্চিত করুন
            </label>
            <input
              id="signup-confirm-password"
              name="confirmPassword"
              type="password"
              required
              minLength={8}
              placeholder="আবার লিখুন"
              className={INPUT_CLASSES}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0f8a42] hover:bg-[#0c7337] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl shadow-sm hover:shadow transition-all text-sm mt-2 cursor-pointer"
          >
            {isLoading ? "অপেক্ষা করুন..." : "অ্যাকাউন্ট তৈরি করুন"}
          </button>
        </form>

        <div className="relative flex items-center justify-center my-4">
          <div className="border-t border-gray-100 w-full" />
          <span className="bg-white px-3 text-xs text-gray-400 absolute">
            অথবা
          </span>
        </div>

        <SocialAuthButtons />

        <p className="text-center text-xs text-gray-500 pt-2">
          অ্যাকাউন্ট আছে?{" "}
          <Link
            href="/signin"
            className="text-[#0f8a42] font-semibold hover:underline"
          >
            সাইন ইন করুন
          </Link>
        </p>
      </div>

      <Link
        href="/"
        className="text-xs text-gray-500 hover:text-gray-800 transition-colors mt-6 flex items-center gap-1 font-medium"
      >
        ← হোম পেজে ফিরে যান
      </Link>
    </div>
  );
}
