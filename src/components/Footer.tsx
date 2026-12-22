"use client";

import React, { useState, useEffect } from "react";

export default function Footer() {
  const [time, setTime] = useState("");
  const [isDark, setIsDark] = useState(false);
  // New state to control the visual switch after a delay
  const [isSwitchActive, setIsSwitchActive] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null); // set in effect: new Date() during prerender is rejected by Cache Components

  // Live clock effect
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const day = now
        .toLocaleDateString("en-US", { weekday: "short" })
        .toUpperCase();
      const timeString = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setTime(`${day} ${timeString}`);
      setCurrentYear(now.getFullYear());
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // --- THE MAGIC: Delay the theme switch ---
  const handleToggle = () => {
    // 1. Start the toggle animation immediately
    const newMode = !isDark;
    setIsDark(newMode);

    // 2. Wait for the toggle dot to slide, THEN switch the whole footer
    setTimeout(() => {
      setIsSwitchActive(newMode);
    }, 400); // 400ms delay gives the dot time to slide across
  };

  return (
    <footer
      id="contact"
      className={`relative w-full pt-20 pb-8 px-6 md:px-12 select-none overflow-hidden transition-colors duration-700 ease-in-out ${
        isSwitchActive
          ? "bg-[#121212] text-[#f2f1ec]"
          : "bg-[#f2f1ec] text-[#1a1a1a]"
      }`}
    >
      {/* --- TOP ROW: NAVIGATION & BACK TO TOP --- */}
      <div className="max-w-350 mx-auto flex justify-between items-start mb-20 md:mb-32">
        {/* Navigation Links */}
        <div className="flex flex-col gap-8">
          <span
            className={`text-[10px] tracking-[0.25em] uppercase font-semibold transition-colors duration-700 ${
              isSwitchActive ? "text-gray-500" : "text-[#888]"
            }`}
          >
            Navigation
          </span>
          <nav className="flex flex-col gap-5">
            {["About", "Work", "Testimonials", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-lg md:text-2xl font-bold uppercase tracking-tight transition-colors duration-300 w-fit ${
                  isSwitchActive ? "hover:text-gray-400" : "hover:text-gray-500"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* --- MIDDLE ROW: GIANT WATERMARK --- */}
      <div className="w-full flex justify-center items-center mb-24 md:mb-32">
        <h1
          className={`text-[15vw] md:text-[10vw] leading-none font-black tracking-tighter uppercase whitespace-nowrap transition-colors duration-1000 ${
            isSwitchActive ? "text-[#1a1a1a]" : "text-[#dcdcd6]"
          }`}
        >
          Nitin R. Satpute
        </h1>
      </div>

      {/* --- BOTTOM ROW: FOOTER INFO --- */}
      <div
        className={`max-w-350 mx-auto border-t pt-8 flex flex-col md:flex-row justify-between items-end md:items-center gap-8 transition-colors duration-700 ${
          isSwitchActive ? "border-[#333]" : "border-[#d8d8d1]"
        }`}
      >
        {/* Left: Copyright & Dev Credit */}
        <div
          className={`flex flex-col md:flex-row items-center gap-3 md:gap-6 text-[10px] md:text-xs tracking-[0.15em] uppercase font-medium transition-colors duration-700 ${
            isSwitchActive ? "text-gray-500" : "text-[#888]"
          }`}
        >
          <p>© {currentYear ?? ""} Nitin R. Satpute</p>
          <span
            className={`hidden md:block ${isSwitchActive ? "text-gray-700" : "text-gray-300"}`}
          >
            |
          </span>
          <p>Dev by Piyush A</p>
          {/* --- BOTTOM LEFT: MOOD TOGGLE SWITCH --- */}
            <button
              onClick={handleToggle}
              className={`w-12 h-6 rounded-full relative flex items-center p-1 cursor-pointer transition-all duration-300 ease-in-out ${
                isDark // Notice: We use isDark here so the button changes immediately
                  ? "bg-[#333] border-[#555]"
                  : "bg-white border-[#d1d1cb] shadow-sm hover:border-gray-400"
              }`}
              aria-label="Toggle dark mode"
            >
              {/* The sliding circle */}
              <div
                className={`w-4 h-4 rounded-full shadow-md transition-all duration-300 ease-in-out ${
                  isDark
                    ? "translate-x-6 bg-[#f2f1ec]"
                    : "translate-x-0 bg-black"
                }`}
              ></div>
            </button>
        </div>

        {/* Right: Live Clock */}
        <div
          className={`flex items-center gap-8 transition-colors duration-700 ${
            isSwitchActive ? "text-gray-500" : "text-[#666]"
          }`}
        >
          <div className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-medium min-w-25 text-right">
            {time || "Loading..."}
          </div>
        </div>
      </div>
    </footer>
  );
}