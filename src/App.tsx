import {
  useMemo,
  useState,
} from "react";

import {
  CssBaseline,
  ThemeProvider,
} from "@mui/material";

import {
  createAppTheme,
} from "./theme/theme";

import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";

const App = () => {
  const [darkMode, setDarkMode] =
    useState(true);

  const theme = useMemo(
    () =>
      createAppTheme(
        darkMode
          ? "dark"
          : "light"
      ),
    [darkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <MainLayout
        darkMode={darkMode}
        onThemeToggle={() =>
          setDarkMode(
            (previous) =>
              !previous
          )
        }
      >
        <Dashboard />
      </MainLayout>
    </ThemeProvider>
  );
};

export default App;