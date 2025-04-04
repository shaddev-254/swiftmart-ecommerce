'use client';

import { useAuth } from '@/providers/auth/useAuth';
import { useState } from 'react';
import Link from 'next/link';

export default function AccountDropdown() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  if (!user) {
    return (
      <div className="flex gap-2">
        <Link href="/login" className="text-sm hover:underline">Login</Link>
        <span>|</span>
        <Link href="/signup" className="text-sm hover:underline">Sign Up</Link>
      </div>
    );
  }

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="text-sm font-medium">
        {user.name || 'My Account'}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-10">
          <Link href="/account" className="block px-4 py-2 hover:bg-gray-100">My Account</Link>
          <Link href="/orders" className="block px-4 py-2 hover:bg-gray-100">My Orders</Link>
          <button
            onClick={() => {
              logout();
              setOpen(false);
            }}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
