"use client";

import Link from "next/link";
import { Home } from "lucide-react";

export default function HomeIcon() {
  return (
    <Link href="/">
      <a className="flex items-center justify-center p-2 hover:bg-gray-200 rounded-full">
        <Home className="w-6 h-6 text-gray-800" />
      </a>
    </Link>
  );
}
