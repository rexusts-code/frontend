/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { User } from '../types/pengguna';

// 1. Definisikan tipe data untuk State Global Anda
// Sesuaikan interface ini dengan kebutuhan data aplikasi UAS Anda
interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
}

// 2. Inisialisasi Context
const AppContext = createContext<AppContextType | undefined>(undefined);

// 3. EXPORT Provider (Pastikan ada kata 'export')
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated,
        setIsAuthenticated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// 4. EXPORT Hook 'useApp' (Inilah yang memperbaiki error TS2305)
export const useApp = () => {
  const context = useContext(AppContext);

  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }

  return context;
};
