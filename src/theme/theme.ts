import {
  createTheme,
  type ThemeOptions,
} from "@mui/material/styles";

export const createAppTheme = (
  mode: "light" | "dark"
) => {
  const darkTheme: ThemeOptions = {
    palette: {
      mode: "dark",

      background: {
        default: "#070B17",
        paper: "rgba(15, 23, 42, 0.72)",
      },

      primary: {
        main: "#8B5CF6",
      },

      secondary: {
        main: "#06B6D4",
      },

      success: {
        main: "#10B981",
      },

      warning: {
        main: "#F59E0B",
      },

      error: {
        main: "#F43F5E",
      },

      text: {
        primary: "#F8FAFC",
        secondary: "#94A3B8",
      },
    },

    typography: {
      fontFamily: [
        "Inter",
        "Roboto",
        "Arial",
        "sans-serif",
      ].join(","),
    },

    shape: {
      borderRadius: 16,
    },

    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            background:
              "linear-gradient(145deg, rgba(15,23,42,0.88), rgba(15,23,42,0.55))",

            backdropFilter: "blur(24px)",

            border:
              "1px solid rgba(255,255,255,0.08)",

            boxShadow:
              "0 20px 50px rgba(0,0,0,0.25)",
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            textTransform: "none",
            fontWeight: 600,
          },
        },
      },

      MuiTextField: {
        defaultProps: {
          size: "small",
        },
      },
    },
  };

  const lightTheme: ThemeOptions = {
    palette: {
      mode: "light",

      primary: {
        main: "#7C3AED",
      },

      secondary: {
        main: "#0891B2",
      },

      background: {
        default: "#F5F7FB",
        paper: "#FFFFFF",
      },
    },
  };

  return createTheme(
    mode === "dark"
      ? darkTheme
      : lightTheme
  );
};