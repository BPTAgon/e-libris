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
  FunnelIcon,
  ChevronDownIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/solid";

import { NavBarProps } from "@/types";
import { useTheme } from "@/context/ThemeContext";
import FacetFilterContent from "@/components/FacetFilter";
import Dropdown from "@/components/Dropdown";
import { useLanguage } from "@/context/LanguageContext";

const NavBar = ({
  items,
  brand,
  langList,
  facetContent,
  settings,
}: NavBarProps) => {
  const [activeMenu, setActiveMenu] = useState<"nav" | "facet" | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage(); // global language state

  // Close all menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setIsSettingsOpen(false);
  }, [pathname]);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between w-full h-14 px-4 border-b border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-white">
      {/* Left Section */}
      <div className="flex items-center gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-2xl font-bold whitespace-nowrap"
        >
          {brand}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative transition-colors duration-200 ${
                  isActive
                    ? "dark:text-white text-gray-800 font-semibold after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full dark:after:bg-white after:bg-gray-800"
                    : "text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Right Section (Desktop) */}
      <div className="hidden md:flex items-center gap-4">
        {/* Language Switcher */}
        <Dropdown
          selected={language} // global state
          setSelected={setLanguage} // updates LanguageContext
          options={langList.map((l) => ({
            label: l.label,
            value: l.code,
          }))}
          icon={<GlobeAltIcon className="w-5 h-5" />}
        />

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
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
        <Link
          href={"/profile"}
          aria-label="User Profile"
          className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        >
          <UserCircleIcon className="w-7 h-7" />
        </Link>
      </div>

      {/* Right Section (Mobile) */}
      <div className="flex md:hidden items-center gap-4">
        {pathname === "/browse" && (
          <button
            onClick={() =>
              setActiveMenu(activeMenu === "facet" ? null : "facet")
            }
          >
            <FunnelIcon className="w-7 h-7" />
          </button>
        )}

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setActiveMenu(activeMenu === "nav" ? null : "nav")}
          aria-label="Toggle Mobile Menu"
          className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        >
          {activeMenu === "nav" ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Shared Mobile Menu Container */}
      {activeMenu && (
        <div className="absolute top-14 left-0 w-full h-screen border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-md md:hidden p-4 overflow-y-auto">
          {activeMenu === "nav" && (
            <div className="flex flex-col space-y-2">
              {items.map((item) => {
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

              {/* Settings Accordion */}
              <div>
                <button
                  onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                  className="flex justify-between items-center w-full px-3 py-2 rounded-md text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <span>{settings.label}</span>
                  <ChevronDownIcon
                    className={`h-5 w-5 transition-transform ${
                      isSettingsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isSettingsOpen && (
                  <div className="pl-6 flex flex-col gap-2 mt-2">
                    {/* Dark Mode Toggle */}
                    <button
                      onClick={toggleTheme}
                      aria-label="Toggle Dark Mode"
                      className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                      {isDark ? (
                        <SunIcon className="w-6 h-6 text-yellow-400" />
                      ) : (
                        <MoonIcon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                      )}
                      <span>{settings.theme}</span>
                    </button>

                    {/* Profile */}
                    <Link
                      href={"/profile"}
                      aria-label="User Profile"
                      className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                      <UserCircleIcon className="w-6 h-6" />
                      <span>{settings.profile}</span>
                    </Link>

                    {/* Language Switcher (Mobile) */}
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="language"
                        className="text-sm text-gray-600 dark:text-gray-400"
                      >
                        {settings.language}
                      </label>
                      <Dropdown
                        selected={language} // ✅ global
                        setSelected={setLanguage} // ✅ updates global
                        options={langList.map((l) => ({
                          label: l.label,
                          value: l.code,
                        }))}
                        icon={<GlobeAltIcon className="w-5 h-5" />}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeMenu === "facet" && (
            <FacetFilterContent
              langList={facetContent.langList}
              filters={facetContent.filters}
              content={facetContent.content}
            />
          )}
        </div>
      )}
    </nav>
  );
};

export default NavBar;
