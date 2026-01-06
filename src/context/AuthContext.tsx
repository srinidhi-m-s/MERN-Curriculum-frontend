import { createContext } from "react";
import type { AuthContextType } from "@/types/AuthContextype";

export const AuthContext = createContext<AuthContextType | null>(null);

