/* =============================
   NAVBAR (Senior-Level, No UI Change)
============================= */

"use client";

import { memo } from "react";
interface NavLinksProps {
  items: NavItem[];
}

interface NavbarProps {
  navigation: NavItem[];
}

const NavLinks = memo(function NavLinks({ items }: NavLinksProps) {
  return (
    <div className="flex items-center gap-6 text-[13px] font-medium text-slate-300">
      {items.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="hover:text-cyan-400 transition-colors"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
});

const NavLogoButton = memo(function NavLogoButton() {
  return (
    <button className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-transform">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5">
        <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
      </svg>
    </button>
  );
});

export const Navbar = memo(function Navbar({ navigation }: NavbarProps) {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-[100]">
      <div className="bg-[#161b22]/80 backdrop-blur-md border border-white/5 h-16 rounded-2xl flex items-center justify-between px-8 shadow-2xl">
        <NavLinks items={navigation} />
        <NavLogoButton />
      </div>
    </nav>
  );
});
/*button*/
interface ButtonProps {
  label: string;
  showIcon?: boolean; // فقط وقتی true باشه دایره + فلش نمایش داده میشه
  onClick?: () => void;
  className?: string;
}

export function Button({ label, showIcon = false, onClick, className }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={
        "relative px-10 py-3 rounded-full text-sm font-bold " +
        "bg-black text-white border border-white/20 " +
        "transition-all duration-300 overflow-visible group " +
        "flex items-center gap-3 " +
        (className || "")
      }
    >
      <span
        className="
          absolute inset-0 rounded-full border border-white/30
          pointer-events-none
          transition-transform duration-300
          rotate-0
          group-hover:rotate-6
        "
        style={{ transformOrigin: "center" }}
      />

      <span className="relative z-10">{label}</span>

      {showIcon && (
        <span
          className="
            relative z-10 w-7 h-7 rounded-full bg-cyan-500
            flex items-center justify-center text-black text-xs font-bold
            shadow-lg
          "
        >
          ↗
        </span>
      )}
    </button>
  );
}
