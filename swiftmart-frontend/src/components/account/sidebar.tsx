"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { removeToken } from "@/lib/utils";
import { LogOut, User, Package, Heart, Settings } from "lucide-react";

const links = [
  { href: "/account", label: "My Info", icon: <User size={16} /> },
  { href: "/account/orders", label: "My Orders", icon: <Package size={16} /> },
  { href: "/account/wishlist", label: "Wishlist", icon: <Heart size={16} /> },
  { href: "/account/settings", label: "Settings", icon: <Settings size={16} /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    removeToken();
    router.push("/login");
  };

  return (
    <aside className="w-full sm:w-60 bg-white p-4 border rounded-xl flex flex-col justify-between min-h-screen">
      <div>
        <h2 className="text-lg font-semibold mb-4 px-2">My Account</h2>
        <nav className="space-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-sm font-medium",
                pathname === link.href
                  ? "bg-orange-500 text-white shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="mt-6 flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-100 rounded-lg text-sm font-medium transition-all"
      >
        <LogOut size={16} />
        Logout
      </button>
    </aside>
  );
}
