import React from "react";
import { motion } from "framer-motion";
// Professional SVG logo, no external icons

const Logo = ({ size = "default", showText = true, className = "" }) => {
  const sizes = {
    small: "w-6 h-6",
    default: "w-8 h-8",
    large: "w-12 h-12",
  };
  const textSizes = {
    small: "text-sm",
    default: "text-xl",
    large: "text-2xl",
  };
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center space-x-2 ${className}`}
    >
      {/* Professional SVG Logo */}
      <div className={`relative ${sizes[size]}`}>
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect x="2" y="18" width="44" height="24" rx="6" fill="#2563eb" />
          <path
            d="M24 6L6 22h6v14h24V22h6L24 6z"
            fill="#fff"
            stroke="#2563eb"
            strokeWidth="2"
          />
          <circle cx="16" cy="34" r="3" fill="#2563eb" />
          <circle cx="32" cy="34" r="3" fill="#2563eb" />
        </svg>
      </div>
      {/* Logo Text */}
      {showText && (
        <motion.div
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col"
        >
          <span
            className={`font-extrabold text-gray-900 dark:text-white tracking-tight ${textSizes[size]}`}
          >
            Roommate
          </span>
          <span className={`font-semibold text-primary-600 ${textSizes[size]}`}>
            Matcher
          </span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Logo;
