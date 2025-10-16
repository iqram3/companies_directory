import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import React from "react";

const Header: React.FC = React.memo(() => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className="fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-between 
      px-4 sm:px-6 lg:px-8 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-sm 
      transition-colors duration-300 will-change-transform"
    >
      <h1
        className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100"
        style={{ minHeight: "1.5rem" }}
      >
        Companies Directory
      </h1>

      <button
        onClick={toggleTheme}
        aria-label="Toggle Theme"
        className="w-10 h-10 flex items-center justify-center rounded-full 
        bg-gray-200 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 
        hover:scale-105 transition-transform duration-200"
      >
        <motion.div
          key={theme}
          initial={false}
          animate={{ rotate: theme === "dark" ? 0 : 360 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {theme === "dark" ? (
            <Moon size={20} className="text-gray-100" />
          ) : (
            <Sun size={20} className="text-yellow-500" />
          )}
        </motion.div>
      </button>
    </header>
  );
});

export default Header;
