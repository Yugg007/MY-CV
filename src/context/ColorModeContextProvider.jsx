import React, { useEffect, useMemo, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import buildTheme from "../theme";
import { ColorModeContext } from "./colorModeContext";

const STORAGE_KEY = "portfolio-color-mode";

function getInitialMode() {
    if (typeof window === "undefined") return "dark";
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
    const prefersLight = window.matchMedia?.("(prefers-color-scheme: light)").matches;
    return prefersLight ? "light" : "dark";
}

export default function ColorModeProvider({ children }) {
    const [mode, setMode] = useState(getInitialMode);

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY, mode);
    }, [mode]);

    const toggleMode = () => setMode((prev) => (prev === "dark" ? "light" : "dark"));

    const theme = useMemo(() => buildTheme(mode), [mode]);
    const contextValue = useMemo(() => ({ mode, toggleMode }), [mode]);

    return (
        <ColorModeContext.Provider value={contextValue}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    );
}
