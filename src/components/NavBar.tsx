import { navItems } from "../lib/constants";

import Link from "next/link";
import { SunIcon, UserCircleIcon, MoonIcon } from "@heroicons/react/24/solid";

const NavBar = () => {
  return (
    <nav className="sticky top-0 flex flex-nowrap items-center justify-between w-full px-4 border-b border-gray-700 dark:bg-gray-900 dark:text-white h-14 ">
      <div className="flex items-center gap-5 ">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={item.className ?? "text-nowrap hover:text-gray-300"}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-5 ">
        <button>
          <SunIcon className="w-7 h-7 cursor-pointer dark:hidden" />
          <MoonIcon className="hidden w-7 h-7 cursor-pointer dark:block" />
        </button>
        <button>
          <UserCircleIcon className="w-7 h-7 cursor-pointer" />
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
