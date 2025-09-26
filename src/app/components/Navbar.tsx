"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
      <nav className="w-full bg-white shadow px-6 py-3 flex flex-col">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src="/logo.png" alt="Gov Logo" className="h-10" />
            <span className="hidden sm:block font-semibold text-gray-700 text-sm sm:text-base">
              Ministry of Housing & Urban Affairs
            </span>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex space-x-6 text-gray-700 font-medium items-center">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/campaign">Campaign Snapshot</Link></li>
            <li><Link href="/reports">Reports</Link></li>
            <li><Link href="/citizen">Citizen Corner</Link></li>
            <li><Link href="/dumpsite">Dumpsite Remediation</Link></li>
            <li><Link href="/bulletin">Daily Bulletin</Link></li>
            <li><Link href="/partners">Partners</Link></li>
            <li><Link href="/downloads">Downloads</Link></li>
            <li>
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Login
              </button>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
            <Link href="/">Home</Link>
            <Link href="/campaign">Campaign Snapshot</Link>
            <Link href="/reports">Reports</Link>
            <Link href="/citizen">Citizen Corner</Link>
            <Link href="/dumpsite">Dumpsite Remediation</Link>
            <Link href="/bulletin">Daily Bulletin</Link>
            <Link href="/partners">Partners</Link>
            <Link href="/downloads">Downloads</Link>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                setIsLoginModalOpen(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full"
            >
              Login
            </button>
          </div>
        )}
      </nav>

      {/* ✅ Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-8 w-80 relative">
            {/* Close Button */}
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
              Choose Login Type
            </h2>

            <div className="flex flex-col space-y-4">
              <Link href="/admins_side/login">
                <button
                  onClick={() => setIsLoginModalOpen(false)}
                  className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition"
                >
                  Admin Login
                </button>
              </Link>
              <Link href="/citizens_side/login">
                <button
                  onClick={() => setIsLoginModalOpen(false)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Citizen Login
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
