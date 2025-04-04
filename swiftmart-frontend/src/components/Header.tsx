"use client";

import HomeIcon from "@/components/HomeIcon";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-white shadow">
      {/* Left side: Home icon */}
      <HomeIcon />
      
      {/* Center or right side: Other navigation elements */}
      {/* For example, you can add a logo or navigation links here */}
    </header>
  );
}
