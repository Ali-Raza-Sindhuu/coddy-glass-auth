import { IoSunny, IoMoon } from "react-icons/io5";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className="rounded-full p-2 bg-white/60 dark:bg-white/10 text-[#4a4a68] dark:text-white hover:bg-white/90 dark:hover:bg-white/20 transition-colors duration-200 cursor-pointer shrink-0"
    >
      {theme === "light" ? <IoMoon size={18} /> : <IoSunny size={18} />}
    </button>
  );
};

export default ThemeToggle;
