"use client";

import { useAuth } from "@/providers/auth/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AccountPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user]);

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center h-[60vh]">
        <p className="text-gray-600 text-lg">Loading your account...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">👤 My Profile</h1>
      <div className="space-y-3 text-gray-800">
        <p>
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>

        <div className="mt-6">
          <button
            onClick={() => router.push("/account/settings")}
            className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-lg transition"
          >
            ✏️ Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
