import React from "react";

export default function Card({ thememode }) {
  return (
    <div
      className={`p-5 rounded-xl text-center transition-all duration-300
      ${thememode === "dark"
        ? "bg-neutral-950 text-amber-50 shadow-md shadow-amber-200/10"
        : "bg-white text-gray-900 shadow-lg shadow-gray-300/40"
      }`}
    >
      <h2 className="text-xl font-semibold mb-2">Profile Card</h2>
      <p>This is a simple card showing {thememode} mode.</p>
    </div>
  );
}
