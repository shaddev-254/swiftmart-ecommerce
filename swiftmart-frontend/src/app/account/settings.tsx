"use client";

import { useAuth } from "@/providers/auth/useAuth";
import { useState } from "react";

export default function SettingsPage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    alert("🚧 Profile update feature coming soon!");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">⚙️ Settings</h1>
      <form onSubmit={handleUpdate} className="space-y-4 max-w-md bg-white p-4 rounded shadow">
        <div>
          <label className="block mb-1">Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded p-2" />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded p-2" />
        </div>
        <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">
          Update Profile
        </button>
      </form>
    </div>
  );
}
