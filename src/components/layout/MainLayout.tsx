import {
  Box,
} from "@mui/material";

import {
  type ReactNode,
  useState,
} from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";

interface Props {
  children: ReactNode;
  darkMode: boolean;
  onThemeToggle: () => void;
}

const MainLayout = ({
  children,
  darkMode,
  onThemeToggle,
}: Props) => {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 80% 10%, rgba(124,58,237,.12), transparent 30%), #070B17",
      }}
    >
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() =>
          setMobileOpen(false)
        }
      />

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
        }}
      >
        <Header
          onMenuClick={() =>
            setMobileOpen(true)
          }
          darkMode={darkMode}
          onThemeToggle={
            onThemeToggle
          }
        />

        <Box
          component="main"
          sx={{
            p: {
              xs: 2,
              sm: 3,
              lg: 4,
            },
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;