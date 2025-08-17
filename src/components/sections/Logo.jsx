import React from "react";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      {/* Initials */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 120 60"
        className="w-14 h-10"
      >
        <text
          x="10"
          y="40"
          fill="currentColor"
          fontFamily="Inter, sans-serif"
          fontSize="32"
          fontWeight="700"
        >
          JS
        </text>
        {/* Subtle coding element */}
        <text
          x="70"
          y="40"
          fill="currentColor"
          fontFamily="monospace"
          fontSize="20"
          fontWeight="500"
        >
          {"</>"}
        </text>
      </svg>

      {/* Optional text for navbar */}
      <span className="font-semibold text-lg hidden sm:inline">
        Jubayer Sarker
      </span>
    </div>
  );
};

export default Logo;
