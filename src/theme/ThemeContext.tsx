import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Appearance } from "react-native";
import { storage } from "../utils/storage";

export type ThemeMode = "light" | "dark";

export const lightColors = {
    background: "#F4F4F5",
    surface: "#FFFFFF",
    surfaceAlt: "#FAFAFA",
    primary: "#FF3366",
    secondary: "#00C2D1",
    accent: "#CCFF00",
    text: "#09090B",
    textMuted: "#71717A",
    border: "#E4E4E7",
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    bubbleSelf: "#FF3366",
    bubbleSelfText: "#FFFFFF",
    bubbleOther: "#F1F1F4",
    bubbleOtherText: "#09090B",
    overlay: "rgba(0,0,0,0.4)",
};

export const darkColors = {
    background: "#09090B",
    surface: "#18181B",
    surfaceAlt: "#1F1F23",
    primary: "#FF3366",
    secondary: "#00E5FF",
    accent: "#CCFF00",
    text: "#FAFAFA",
    textMuted: "#A1A1AA",
    border: "#27272A",
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    bubbleSelf: "#FF3366",
    bubbleSelfText: "#FFFFFF",
    bubbleOther: "#27272A",
    bubbleOtherText: "#FAFAFA",
    overlay: "rgba(0,0,0,0.6)",
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 };
export const radius = { sm: 8, md: 12, lg: 16, xl: 24, pill: 9999 };
export const shadowSoft = {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
};
export const shadowMedium = {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 6,
};

type ThemeCtx = {
    mode: ThemeMode;
    colors: typeof lightColors;
    toggle: () => void;
    setMode: (m: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeCtx | undefined>(undefined);

const STORAGE_KEY = "nearby_theme_mode";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [mode, setModeState] = useState<ThemeMode>(
        (Appearance.getColorScheme() as ThemeMode) || "dark"
    );

    useEffect(() => {
        (async () => {
            const stored = await storage.getItem(STORAGE_KEY, "dark" as ThemeMode);
            if (stored === "light" || stored === "dark") setModeState(stored);
        })();
    }, []);

    const setMode = (m: ThemeMode) => {
        setModeState(m);
        storage.setItem(STORAGE_KEY, m);
    };

    const toggle = () => setMode(mode === "dark" ? "light" : "dark");

    const value = useMemo<ThemeCtx>(
        () => ({
            mode,
            colors: mode === "dark" ? darkColors : lightColors,
            toggle,
            setMode,
        }),
        [mode]
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
    return ctx;
}
