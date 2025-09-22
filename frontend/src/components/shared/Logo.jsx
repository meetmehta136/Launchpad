import React from 'react';

const Logo = ({ className = "", size = "default", animated = true }) => {
  const sizeClasses = {
    small: "text-lg",
    default: "text-2xl",
    large: "text-4xl",
    hero: "text-6xl"
  };

  const iconSizes = {
    small: "w-6 h-6",
    default: "w-8 h-8",
    large: "w-12 h-12",
    hero: "w-16 h-16"
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Animated Rocket Icon */}
      <div className={`relative ${animated ? 'animate-float' : ''}`}>
        <svg
          className={`${iconSizes[size]} text-[#6366f1] transition-all duration-300 ${animated ? 'hover:scale-110 hover:text-[#8b5cf6]' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>

        {/* Glow effect */}
        {animated && (
          <div className="absolute inset-0 bg-[#6366f1] rounded-full blur-md opacity-30 animate-pulse"></div>
        )}
      </div>

      {/* Text Logo */}
      <div className={`${sizeClasses[size]} font-bold`}>
        <span className="bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
          Launch
        </span>
        <span className="text-[#ec4899] ml-1">
          pad
        </span>

        {/* Animated underline */}
        {animated && (
          <div className="h-0.5 bg-gradient-to-r from-[#6366f1] to-[#ec4899] mt-1 rounded-full animate-shimmer"></div>
        )}
      </div>
    </div>
  );
};

export default Logo;
