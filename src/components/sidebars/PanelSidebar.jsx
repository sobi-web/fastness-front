"use client";

import { XMarkIcon, Bars3Icon } from "@heroicons/react/24/outline";
import { useState } from "react";

export default function PanelSidebar({ title, menuItems }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <aside
        className={`
    bg-[#1a1c20] text-white h-screen sticky top-0 
    transition-all duration-300 ease-in-out p-4
    ${isOpen ? "w-64" : "w-20"}
    hidden lg:flex flex-col
  `}
      >
        {/* Header */}
        <div
          className={`flex items-center p-4 border-b border-[#333] ${
            isOpen ? "justify-between" : "justify-center"
          }`}
        >
          {isOpen && (
            <h2 className="text-lg font-semibold whitespace-nowrap text-ellipsi">
              {title}
            </h2>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 hover:bg-[#cf7500] rounded"
          >
            {isOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* منو */}
        <nav className="flex flex-col gap-1 p-3">
          {menuItems.map((item, i) => (
            <a
              key={i}
              href={item.href}
              className={`
              flex items-center ${
                isOpen ? "justify-start" : "justify-center"
              } gap-3 py-2 rounded-md transition 
              hover:bg-linear-to-r from-[#f0a500] to-[#cf7500] text-white
            `}
            >
              {item.icon}
              {isOpen && (
                <span className="text-sm overflow-hidden whitespace-nowrap text-ellipsis">
                  {item.name}
                </span>
              )}
            </a>
          ))}
        </nav>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-[#1a1c20]/90 backdrop-blur-md text-white flex items-center justify-between px-4 py-4 shadow-md z-50">
        <h1 className="text-lg font-semibold">پنل کاربری</h1>
        <button onClick={() => setIsOpen(true)}>
          <Bars3Icon className="w-7 h-7" />
        </button>
      </div>

      {/* Sidebar drawer mobile */}
      <div
        className={`
          fixed top-0 right-0 h-full w-64 bg-[#1a1c20]/95 backdrop-blur-md text-white z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"} 
          lg:hidden
        `}
      >
        <div className="flex justify-between items-center p-4 border-b border-[#333]">
          <p className="font-semibold">منو</p>
          <button onClick={() => setIsOpen(false)}>
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex flex-col gap-2 p-3">
          {menuItems.map((item, i) => (
            <a
              key={i}
              href={item.href}
              className="flex items-center gap-3 hover:bg-linear-to-r from-[#f0a500] to-[#cf7500] px-3 py-2 rounded-md transition"
            >
              {item.icon}
              <span className="text-sm">{item.name}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* Overlay when mobile menu is open */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
        />
      )}
    </>
  );
}
