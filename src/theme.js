import { createTheme } from "@mui/material/styles";

// Central design tokens. Change ACCENT to re-skin the whole site.
const ACCENT = "#0d9488"; // teal — used sparingly: name mark, CTAs, hover states

export const getDesignTokens = (mode) => ({
    palette: {
        mode,
        primary: {
            main: ACCENT,
            contrastText: mode === "dark" ? "#04211c" : "#ffffff",
        },
        ...(mode === "dark"
            ? {
                background: {
                    default: "#0b0f19",
                    paper: "#141a29",
                },
                text: {
                    primary: "#f1f4f9",
                    secondary: "#8b93a7",
                },
                divider: "#242b3d",
            }
            : {
                background: {
                    default: "#f7f8fa",
                    paper: "#ffffff",
                },
                text: {
                    primary: "#10151f",
                    secondary: "#586174",
                },
                divider: "#e4e7ec",
            }),
    },
    shape: {
        borderRadius: 10,
    },
    typography: {
        fontFamily: '"Inter", "Segoe UI", Roboto, sans-serif',
        h1: { fontWeight: 700, letterSpacing: "-0.02em" },
        h2: { fontWeight: 700, letterSpacing: "-0.01em" },
        h3: { fontWeight: 600 },
        h4: { fontWeight: 600 },
        h5: { fontWeight: 600 },
        h6: { fontWeight: 600 },
        button: { fontWeight: 600, textTransform: "none" },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    paddingLeft: 20,
                    paddingRight: 20,
                    paddingTop: 10,
                    paddingBottom: 10,
                },
            },
        },
        MuiCssBaseline: {
            styleOverrides: {
                "*": {
                    scrollbarWidth: "thin",
                },
                body: {
                    transition: "background-color 0.3s ease, color 0.3s ease",
                },
            },
        },
    },
});

export const mono = '"JetBrains Mono", "Fira Code", monospace';

export default function buildTheme(mode) {
    return createTheme(getDesignTokens(mode));
}
