"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

interface ProfileEditorProps {
  initialName: string;
  email: string;
  image?: string | null;
}

function ProfileEditor({ initialName, email, image }: ProfileEditorProps) {
  const [name, setName] = useState(initialName);
  const [isSaving, setIsSaving] = useState(false);

  const handleUpdateProfile = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);

    await authClient.updateUser(
      { name },
      {
        onSuccess: () => {
          toast.success("প্রোফাইল সফলভাবে আপডেট হয়েছে!");
        },
        onError: (ctx) => {
          toast.error(ctx.error.message || "আপডেট করতে সমস্যা হয়েছে।");
        },
      }
    );

    setIsSaving(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 my-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">আমার প্রোফাইল</h1>
        <p className="text-gray-600 text-sm mt-1">
          আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center border border-gray-200 shrink-0">
          {image ? (
            <Image
              src={image}
              alt={name || "User Avatar"}
              width={64}
              height={64}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-xl font-bold text-gray-600">
              {name?.charAt(0) || "U"}
            </span>
          )}
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">{name}</h2>
          <p className="text-sm text-gray-500">{email}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">তথ্য</h3>
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div>
            <label
              htmlFor="profile-name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              নাম
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f8a42]"
              required
            />
          </div>

          <div>
            <label
              htmlFor="profile-email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              ইমেইল (পরিবর্তনযোগ্য নয়)
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              disabled
              className="w-full px-4 py-2.5 border border-gray-200 bg-gray-50 text-gray-500 rounded-xl cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="bg-[#0f8a42] hover:bg-[#0c7236] text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-md shadow-green-700/20 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
          >
            {isSaving ? "আপডেট হচ্ছে..." : "আপডেট"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500 font-medium">প্রোফাইল লোড হচ্ছে...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <p className="text-gray-700">দয়া করে প্রথমে সাইন ইন করুন।</p>
        <button
          onClick={() => router.push("/signin")}
          className="bg-[#0f8a42] text-white px-6 py-2 rounded-xl font-semibold shadow-md cursor-pointer"
        >
          সাইন ইন করুন
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="max-w-4xl mx-auto px-6 pt-6 flex justify-end">
        <button
          onClick={handleSignOut}
          className="bg-[#ec0101] hover:bg-[#c50101] text-white px-5 py-2.5 rounded-xl font-semibold text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
        >
          সাইন আউট
        </button>
      </div>
      <ProfileEditor
        key={`${user.name}-${user.image ?? ""}`}
        initialName={user.name}
        email={user.email}
        image={user.image}
      />
    </div>
  );
}
