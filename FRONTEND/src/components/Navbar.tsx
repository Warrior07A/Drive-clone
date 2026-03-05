import { useState } from "react";

export default function DriveNavbar() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifCount] = useState(2);

  return (
    <div className="w-full bg-white shadow-md px-5 py-3 flex items-center gap-4" style={{ borderBottom: "3px solid #1a73e8" }}>

      {/* Logo */}
      <div className="flex items-center gap-2 min-w-fit">
        <svg width="28" height="28" viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3L27.5 53H0c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
          <path d="M43.65 25L29.9 1.2C28.55 2 27.4 3.1 26.6 4.5L1.2 48.5c-.8 1.4-1.2 2.95-1.2 4.5h27.5z" fill="#00ac47"/>
          <path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.9 11.5z" fill="#ea4335"/>
          <path d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
          <path d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.4 4.5-1.2z" fill="#2684fc"/>
          <path d="M73.4 26.5l-12.65-21.9c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
        </svg>
        <span className="font-semibold text-gray-700 text-lg tracking-tight">Deep Drive</span>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-xl mx-4">
        <div className={`flex items-center gap-3 px-4 py-2.5 rounded-full transition-all duration-200 ${searchFocused ? "bg-white shadow-md ring-2 ring-blue-400" : "bg-gray-100"}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" width={17} height={17}>
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search Drive..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="bg-transparent outline-none text-sm text-gray-600 placeholder-gray-400 w-full"
          />
        </div>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-1 ml-auto">

        {/* Notification Bell */}
        <button className="relative p-2 rounded-full hover:bg-gray-100 transition-all">
          <svg viewBox="0 0 24 24" fill="none" stroke="#5f6368" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          {notifCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-blue-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
              {notifCount}
            </span>
          )}
        </button>

        {/* Help */}
        <button className="p-2 rounded-full hover:bg-gray-100 transition-all">
          <svg viewBox="0 0 24 24" fill="none" stroke="#5f6368" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </button>

        {/* Settings */}
        <button className="p-2 rounded-full hover:bg-gray-100 transition-all">
          <svg viewBox="0 0 24 24" fill="none" stroke="#5f6368" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-200 mx-2" />

        {/* User Name + Avatar */}
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="text-sm text-gray-600 font-medium hidden sm:block">Akshat</span>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm" style={{ background: "linear-gradient(135deg, #1a73e8, #1557b0)" }}>
            A
          </div>
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-200 mx-2" />

        {/* Hamburger */}
        <button className="p-2 rounded-full hover:bg-gray-100 transition-all">
          <svg viewBox="0 0 24 24" fill="none" stroke="#5f6368" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>
    </div>
  );
}