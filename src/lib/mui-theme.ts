import { createTheme } from "@mui/material/styles";
import type { Theme as AppTheme } from "./theme";

const champagne = "#c9a86a";
const gold = "#dcc08a";
const bronze = "#a9834a";
const ink = "#08080a";
const charcoal = "#101012";
const ivory = "#f4efe6";
const sand = "#d8ccb8";
const muted = "#a49a8b";
const lightInk = "#1a1712";
const lightPaper = "#efe8dc";
const lightBg = "#f7f3ec";

const bodyFont = "var(--font-jost), 'Jost', system-ui, sans-serif";
const displayFont =
  "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif";

export function createMuiTheme(mode: AppTheme) {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode: isDark ? "dark" : "light",
      primary: {
        main: champagne,
        light: gold,
        dark: bronze,
        contrastText: "#0b0b0d",
      },
      secondary: {
        main: isDark ? ivory : lightInk,
        contrastText: isDark ? ink : lightBg,
      },
      background: {
        default: isDark ? ink : lightBg,
        paper: isDark ? charcoal : lightPaper,
      },
      text: {
        primary: isDark ? ivory : lightInk,
        secondary: isDark ? sand : "#453d33",
      },
      divider: isDark ? "rgba(255,255,255,0.12)" : "rgba(26,23,18,0.14)",
      action: {
        hover: isDark ? "rgba(201,168,106,0.08)" : "rgba(154,115,40,0.08)",
      },
    },
    shape: { borderRadius: 2 },
    typography: {
      fontFamily: bodyFont,
      button: {
        fontFamily: bodyFont,
        fontWeight: 500,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        fontSize: "0.68rem",
      },
      body1: { fontFamily: bodyFont },
      body2: { fontFamily: bodyFont },
      h1: { fontFamily: displayFont },
      h2: { fontFamily: displayFont },
      h3: { fontFamily: displayFont },
      h4: { fontFamily: displayFont },
      h5: { fontFamily: displayFont },
      h6: { fontFamily: displayFont },
    },
    components: {
      MuiButtonBase: {
        defaultProps: { disableRipple: false },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            position: "relative",
            overflow: "hidden",
            borderRadius: 0,
            minHeight: 46,
            padding: "0.8rem 1.5rem",
            fontSize: "0.66rem",
            fontWeight: 600,
            letterSpacing: "0.22em",
            lineHeight: 1,
            gap: "0.5rem",
            transition:
              "transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s, background .35s, border-color .35s, color .35s",
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.42) 50%, transparent 70%)",
              transform: "translateX(-130%) skewX(-12deg)",
              transition: "transform .75s ease",
              pointerEvents: "none",
            },
            "&:hover::after": {
              transform: "translateX(130%) skewX(-12deg)",
            },
            "&:active": { transform: "translateY(1px) scale(.995)" },
          },
          contained: {
            color: "#0b0b0d",
            background:
              "linear-gradient(135deg, #e3c98f 0%, #c9a86a 52%, #a9834a 100%)",
            boxShadow: "0 12px 34px -14px rgba(201,168,106,0.65)",
            "&:hover": {
              background:
                "linear-gradient(135deg, #eed7a3 0%, #d4b57a 52%, #b8903f 100%)",
              boxShadow: "0 18px 44px -14px rgba(201,168,106,0.8)",
              transform: "translateY(-2px)",
            },
          },
          outlined: {
            borderColor: isDark
              ? "rgba(201,168,106,0.5)"
              : "rgba(154,115,40,0.55)",
            color: isDark ? ivory : lightInk,
            backgroundColor: "transparent",
            "&:hover": {
              borderColor: champagne,
              backgroundColor: isDark
                ? "rgba(201,168,106,0.1)"
                : "rgba(154,115,40,0.07)",
              boxShadow: "0 12px 30px -18px rgba(201,168,106,0.55)",
              transform: "translateY(-2px)",
            },
          },
          text: {
            padding: "0.5rem 0.75rem",
            minHeight: 0,
            "&:hover": { backgroundColor: "transparent" },
          },
          sizeSmall: {
            minHeight: 38,
            padding: "0.55rem 1rem",
            fontSize: "0.6rem",
          },
          sizeLarge: {
            minHeight: 52,
            padding: "1rem 1.9rem",
            fontSize: "0.72rem",
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            border: isDark
              ? "1px solid rgba(255,255,255,0.15)"
              : "1px solid rgba(26,23,18,0.16)",
            color: isDark ? ivory : lightInk,
            transition:
              "color .3s, border-color .3s, background .3s, transform .3s, box-shadow .3s",
            "&:hover": {
              borderColor: champagne,
              color: champagne,
              backgroundColor: isDark
                ? "rgba(201,168,106,0.1)"
                : "rgba(154,115,40,0.08)",
              boxShadow: "0 10px 26px -16px rgba(201,168,106,0.6)",
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            fontFamily: bodyFont,
            fontSize: "0.875rem",
            backgroundColor: isDark
              ? "rgba(255,255,255,0.04)"
              : "rgba(255,255,255,0.6)",
            color: isDark ? ivory : lightInk,
            transition: "background .3s, box-shadow .3s",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: isDark
                ? "rgba(255,255,255,0.16)"
                : "rgba(26,23,18,0.18)",
              transition: "border-color .3s",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(201,168,106,0.55)",
            },
            "&.Mui-focused": {
              boxShadow: "0 0 0 3px rgba(201,168,106,0.16)",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: champagne,
              borderWidth: 1,
            },
            "&.Mui-error .MuiOutlinedInput-notchedOutline": {
              borderColor: "#f87171",
            },
          },
          input: { padding: "13px 14px" },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            fontFamily: bodyFont,
            fontSize: "0.78rem",
            letterSpacing: "0.08em",
            color: isDark ? muted : "#7a7062",
            "&.Mui-focused": { color: champagne },
          },
        },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: {
            marginLeft: 0,
            marginTop: 6,
            fontSize: "0.68rem",
            letterSpacing: "0.02em",
          },
        },
      },
      MuiSelect: {
        styleOverrides: {
          select: { padding: "13px 14px" },
          icon: { color: champagne },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 0,
            border: isDark
              ? "1px solid rgba(201,168,106,0.2)"
              : "1px solid rgba(154,115,40,0.2)",
            backgroundColor: isDark ? charcoal : "#fbf8f2",
            boxShadow: "0 24px 60px -24px rgba(0,0,0,0.55)",
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            fontFamily: bodyFont,
            fontSize: "0.85rem",
            color: isDark ? sand : "#453d33",
            "&:hover": {
              backgroundColor: isDark
                ? "rgba(201,168,106,0.1)"
                : "rgba(154,115,40,0.08)",
            },
            "&.Mui-selected": {
              backgroundColor: isDark
                ? "rgba(201,168,106,0.16)"
                : "rgba(154,115,40,0.12)",
              color: champagne,
            },
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            borderRadius: 0,
            backgroundColor: "#1a1712",
            color: "#f4efe6",
            fontSize: "0.62rem",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            padding: "8px 10px",
            border: "1px solid rgba(201,168,106,0.3)",
          },
          arrow: { color: "#1a1712" },
        },
      },
    },
  });
}
