import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import { motion as Motion, AnimatePresence } from "framer-motion";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import { useColorMode } from "../context/ColorModeContext";

export default function ThemeToggle() {
    const { mode, toggleMode } = useColorMode();
    const isDark = mode === "dark";

    return (
        <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
            <IconButton
                onClick={toggleMode}
                aria-label="Toggle color mode"
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "8px",
                    width: 40,
                    height: 40,
                    overflow: "hidden",
                    "&:hover": {
                        borderColor: "primary.main",
                        backgroundColor: (theme) =>
                            theme.palette.mode === "dark"
                                ? "rgba(13,148,136,0.12)"
                                : "rgba(13,148,136,0.08)",
                    },
                }}
            >
                <AnimatePresence mode="wait" initial={false}>
                    <Motion.span
                        key={mode}
                        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        style={{ display: "flex" }}
                    >
                        {isDark ? (
                            <LightModeRoundedIcon fontSize="small" sx={{ color: "primary.main" }} />
                        ) : (
                            <DarkModeRoundedIcon fontSize="small" sx={{ color: "primary.main" }} />
                        )}
                    </Motion.span>
                </AnimatePresence>
            </IconButton>
        </Tooltip>
    );
}
