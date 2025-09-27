import { useState } from "react";
import { GlobeAltIcon, ChevronDownIcon } from "@heroicons/react/24/solid";

const LanguageSwitcher = ({ selectedLang, setSelectedLang }) => {
  const [open, setOpen] = useState(false);

  const languages = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
    { code: "de", label: "Deutsch" },
    { code: "am", label: "Amharic" },
    { code: "hd", label: "Hadiyyisa" },
  ];

  return (
    <div className="relative">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition"
      >
        <GlobeAltIcon className="w-5 h-5" />
        <span className="text-sm">
          {languages.find((l) => l.code === selectedLang)?.label || "Language"}
        </span>
        <ChevronDownIcon
          className={`w-4 h-4 transition-transform ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-xl shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 z-50">
          <ul className="py-1 text-sm">
            {languages.map((lang) => (
              <li key={lang.code}>
                <button
                  onClick={() => {
                    setSelectedLang(lang.code);
                    setOpen(false);
                  }}
                  className={`flex w-full px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition ${
                    selectedLang === lang.code
                      ? "font-semibold text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-200"
                  }`}
                >
                  {lang.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
