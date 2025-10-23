"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-gray-800 text-white shadow-sm">
      <div className="container mx-auto flex justify-evenly items-center py-4 px-6">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`hover:text-blue-600 ${
              pathname === href ? "text-blue-600 font-medium" : ""
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
