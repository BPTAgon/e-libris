"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SunIcon,
  MoonIcon,
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

import { navItems } from "../lib/constants";
import { navContent } from "../lib/content";
import { useContent } from "@/lib/providers/contextProvider";

const NavBar = () => {
  const { content } = useContent();
  console.log("NavBar content:", content);
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      setIsDark(false);
      localStorage.setItem("theme", "light");
    } else {
      html.classList.add("dark");
      setIsDark(true);
      localStorage.setItem("theme", "dark");
    }
  };

  // Initialize theme on load
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between w-full h-14 px-4 border-b border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-white">
      {/* Left Section */}
      <div className="flex items-center gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-2xl font-bold whitespace-nowrap"
        >
          {content.navContent.brand}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative transition-colors duration-200 ${
                  isActive
                    ? "text-blue-600 font-semibold after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-blue-600"
                    : "text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          aria-label="Toggle Dark Mode"
          className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        >
          {isDark ? (
            <SunIcon className="w-7 h-7 text-yellow-400" />
          ) : (
            <MoonIcon className="w-7 h-7 text-gray-700 dark:text-gray-300" />
          )}
        </button>

        {/* Profile Icon */}
        <button
          aria-label="User Profile"
          className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        >
          <UserCircleIcon className="w-7 h-7" />
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Mobile Menu"
          className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        >
          {isOpen ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-14 left-0 w-full h-screen border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-md md:hidden">
          <div className="flex flex-col px-4 py-3 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-2 transition ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-semibold dark:bg-blue-900 dark:text-blue-300"
                      : "text-gray-700 hover:bg-gray-100 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
