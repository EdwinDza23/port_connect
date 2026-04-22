import { createContext, useContext } from "react";
import { C } from "./tokens";

export const ThemeContext = createContext({ C, isDark: true });
export const useTheme = () => useContext(ThemeContext);
