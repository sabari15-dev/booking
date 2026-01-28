"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import MenuItem from "./MenuItem";
import NotificationDrawer from "./../notifications/NotificationDrawer";

const navItems = [
  { label: "Admin Dashboard", href: "/dashboard" },
  { label: "Employees", href: "/dashboard/employees" },
  { label: "Approval Requests", href: "/dashboard/requests" },
  { label: "Book for Employees", href: "/dashboard/book" },
];

export default function AdminNavbar() {
  const pathname = usePathname();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ✅ EXACT LOGIC YOU ASKED TO ADD — UNCHANGED */
  const getNavClasses = (path: string) => {
    const active =
      path === "/dashboard"
        ? pathname === "/dashboard"
        : pathname === path || pathname.startsWith(path + "/");

    return `
      transition
      ${active ? "text-[#EF7D05] font-semibold" : "text-[#4A5565] hover:text-[#EF7D05]"}
    `;
  };

  const isActive = (path: string) => {
    if (path === "/dashboard") return pathname === "/dashboard";
    return pathname === path || pathname.startsWith(path + "/");
  };

  const pageTitle =
    navItems.find((item) => isActive(item.href))?.label ?? "Admin Dashboard";

  return (
    <>
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB] shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-2.5">
          {/* LEFT — LOGO */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-linear-to-br from-[#EF7D05] to-[#16A9A7] flex items-center justify-center text-white text-xs font-bold">
              OTS
            </div>
            <span className="hidden sm:block text-sm font-semibold text-[#101828]">
              OTS Travel
            </span>
          </div>

          {/* MOBILE PAGE TITLE */}
          <div className="md:hidden text-sm font-semibold text-[#101828]">
            {pageTitle}
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={getNavClasses(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            {/* NOTIFICATIONS */}
            <button
              className="relative"
              onClick={() => setOpenNotifications(true)}
            >
              <img
                src="/icons/bell-icon.svg"
                alt="Notifications"
                className="w-5 h-5 object-contain"
              />
              <span className="absolute -top-1 -right-1 bg-[#EF7D05] text-white text-[10px] px-1.5 py-px rounded-full font-semibold">
                2
              </span>
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-1 rounded-md hover:bg-gray-100 transition"
            >
              <svg
                className="w-5 h-5 text-[#101828]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* USER — DESKTOP */}
            <div className="hidden md:block relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 rounded-lg transition"
              >
                <div className="w-7 h-7 rounded-full bg-linear-to-br from-[#EF7D05] to-[#16A9A7] flex items-center justify-center text-white text-[10px] font-bold">
                  JD
                </div>
                <span className="text-sm font-medium text-[#101828]">
                  John Doe
                </span>
                <img
                  src="/icons/chevron-down.svg"
                  alt="dropdown"
                  className={`w-4 h-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
                  <MenuItem label="Profile Settings" />
                  <Link href="/dashboard/wallet">
                    <MenuItem label="Wallet" />
                  </Link>
                  <hr className="border-gray-200" />
                  <MenuItem label="Sign Out" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-[#FFF7ED] text-[#EF7D05]"
                    : "text-[#101828] hover:bg-gray-100"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="border-t border-[#E5E7EB] pt-3" />

            {/* USER — MOBILE */}
            <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-100 transition">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#EF7D05] to-[#16A9A7] flex items-center justify-center text-white text-xs font-bold">
                  JD
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#101828]">
                    John Doe
                  </p>
                  <p className="text-xs text-[#6A7282]">Admin</p>
                </div>
              </div>
            </div>

            <button className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition">
              Sign Out
            </button>
          </div>
        )}
      </nav>

      {openNotifications && (
        <NotificationDrawer onClose={() => setOpenNotifications(false)} />
      )}
    </>
  );
}
