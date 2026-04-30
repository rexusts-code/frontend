/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

// 1. Definisikan tipe untuk context
interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
  isDark: boolean;
}

// 2. Buat Context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 3. Gabungan Provider dan UI Logic
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const isDark = theme === "dark";

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark }}>
      {/* Bagian ini menggabungkan logic dari ThemeProvider pertama Anda:
          Menambahkan class 'dark' pada div pembungkus utama.
      */}
      <div className={isDark ? "dark" : ""}>
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
          {children}
        </div>
      </div>
    </ThemeContext.Provider>
  );
};

// 4. Export Hook agar bisa digunakan di komponen lain
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
