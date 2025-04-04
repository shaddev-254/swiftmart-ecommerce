'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { removeToken } from '@/lib/utils';
import { useAuth } from '@/providers/auth/AuthContext';

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user]);

  const handleLogout = () => {
    removeToken();
    router.push('/login');
  };

  const links = [
    { href: '/account', label: '👤 Profile' },
    { href: '/account/orders', label: '📦 Orders' },
    { href: '/account/wishlist', label: '❤️ Wishlist' },
    { href: '/account/settings', label: '⚙️ Settings' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <p className="text-gray-600 text-lg">Checking your session...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">My Account</h2>
        <ul className="space-y-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`block px-3 py-2 rounded-lg font-medium ${
                  pathname === link.href
                    ? 'bg-teal-600 text-white'
                    : 'text-gray-700 hover:bg-gray-200 transition'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2 border-t">
            <button
              onClick={handleLogout}
              className="text-sm text-red-600 hover:underline"
            >
              🚪 Logout
            </button>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
