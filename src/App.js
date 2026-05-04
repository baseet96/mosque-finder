import "./App.css";
import { ThemeProvider, createTheme, CssBaseline, Box } from "@mui/material";
import Header from "./components/Header";
import AutoComplete from "./components/AutoComplete";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1a6b4a",
      light: "#2e8b5a",
      dark: "#0f4a32",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#c9a227",
      light: "#dbb84a",
      dark: "#a07b10",
      contrastText: "#ffffff",
    },
    background: {
      default: "#f2f7f4",
      paper: "#ffffff",
    },
    text: {
      primary: "#1a2e22",
      secondary: "#5a7a68",
    },
    error: {
      main: "#d32f2f",
    },
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: { fontWeight: 700, letterSpacing: "-0.5px" },
    h2: { fontWeight: 700, letterSpacing: "-0.5px" },
    h3: { fontWeight: 700, letterSpacing: "-0.5px" },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    body1: { lineHeight: 1.6 },
    body2: { lineHeight: 1.6 },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    "none",
    "0 1px 4px rgba(26, 107, 74, 0.06)",
    "0 2px 8px rgba(26, 107, 74, 0.08)",
    "0 4px 12px rgba(26, 107, 74, 0.10)",
    "0 4px 16px rgba(26, 107, 74, 0.12)",
    "0 6px 20px rgba(26, 107, 74, 0.12)",
    "0 6px 24px rgba(26, 107, 74, 0.14)",
    "0 8px 28px rgba(26, 107, 74, 0.14)",
    "0 8px 32px rgba(26, 107, 74, 0.16)",
    "0 10px 36px rgba(26, 107, 74, 0.16)",
    "0 10px 40px rgba(26, 107, 74, 0.18)",
    "0 12px 44px rgba(26, 107, 74, 0.18)",
    "0 12px 48px rgba(26, 107, 74, 0.20)",
    "0 14px 52px rgba(26, 107, 74, 0.20)",
    "0 14px 56px rgba(26, 107, 74, 0.22)",
    "0 16px 60px rgba(26, 107, 74, 0.22)",
    "0 16px 64px rgba(26, 107, 74, 0.24)",
    "0 18px 68px rgba(26, 107, 74, 0.24)",
    "0 18px 72px rgba(26, 107, 74, 0.26)",
    "0 20px 76px rgba(26, 107, 74, 0.26)",
    "0 20px 80px rgba(26, 107, 74, 0.28)",
    "0 22px 84px rgba(26, 107, 74, 0.28)",
    "0 22px 88px rgba(26, 107, 74, 0.30)",
    "0 24px 92px rgba(26, 107, 74, 0.30)",
    "0 24px 96px rgba(26, 107, 74, 0.32)",
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#f2f7f4",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 12,
          boxShadow: "none",
          transition: "all 0.2s ease",
          "&:hover": {
            boxShadow: "0 6px 20px rgba(26, 107, 74, 0.28)",
            transform: "translateY(-1px)",
          },
          "&:active": {
            transform: "translateY(0)",
          },
        },
        containedPrimary: {
          background: "linear-gradient(135deg, #1a6b4a 0%, #2e8b5a 100%)",
          "&:hover": {
            background: "linear-gradient(135deg, #155c3e 0%, #267a4e 100%)",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            backgroundColor: "#ffffff",
            transition: "box-shadow 0.2s ease",
            "& fieldset": {
              borderColor: "#cdddd5",
              transition: "border-color 0.2s ease",
            },
            "&:hover fieldset": {
              borderColor: "#1a6b4a",
            },
            "&.Mui-focused": {
              boxShadow: "0 0 0 3px rgba(26, 107, 74, 0.12)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#1a6b4a",
              borderWidth: 2,
            },
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "#1a6b4a",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0 2px 12px rgba(26, 107, 74, 0.08)",
          border: "1px solid rgba(26, 107, 74, 0.07)",
          transition: "transform 0.22s ease, box-shadow 0.22s ease",
          "&:hover": {
            transform: "translateY(-5px)",
            boxShadow: "0 12px 32px rgba(26, 107, 74, 0.18)",
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiCircularProgress: {
      defaultProps: {
        color: "primary",
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="app-wrapper">
        <Header />
        <Box className="app-main">
          <AutoComplete />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
