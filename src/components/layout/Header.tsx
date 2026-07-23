import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  InputBase,
  Avatar,
  Badge,
  Typography,
} from "@mui/material";

import {
  Menu,
  Search,
  Notifications,
} from "@mui/icons-material";

import ThemeToggle from "../common/ThemeToggle";

interface Props {
  onMenuClick: () => void;
  darkMode: boolean;
  onThemeToggle: () => void;
}

const Header = ({
  onMenuClick,
  darkMode,
  onThemeToggle,
}: Props) => {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background:
          "rgba(7,11,23,.72)",
        backdropFilter:
          "blur(20px)",
        borderBottom:
          "1px solid rgba(255,255,255,.06)",
      }}
    >
      <Toolbar
        sx={{
          gap: 2,
          minHeight: "72px !important",
        }}
      >
        <IconButton
          onClick={onMenuClick}
          sx={{
            display: {
              md: "none",
            },
          }}
          color="inherit"
        >
          <Menu />
        </IconButton>

        <Box
          sx={{
            flex: 1,
            maxWidth: 480,
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 2,
            py: 0.8,
            borderRadius: "14px",
            background:
              "rgba(255,255,255,.05)",
            border:
              "1px solid rgba(255,255,255,.08)",
          }}
        >
          <Search
            fontSize="small"
            color="disabled"
          />

          <InputBase
            placeholder="Search employees, reports..."
            sx={{
              flex: 1,
              color: "inherit",
            }}
          />
        </Box>

        <Box sx={{ flex: 1 }} />

        <Typography
          sx={{
            display: {
              xs: "none",
              sm: "block",
            },
          }}
          variant="body2"
        >
          Good morning, Anvesh 👋
        </Typography>

        <ThemeToggle
          darkMode={darkMode}
          onToggle={onThemeToggle}
        />

        <IconButton color="inherit">
          <Badge
            badgeContent={4}
            color="error"
          >
            <Notifications />
          </Badge>
        </IconButton>

        <Avatar
          sx={{
            width: 38,
            height: 38,
            background:
              "linear-gradient(135deg,#7C3AED,#06B6D4)",
          }}
        >
          A
        </Avatar>
      </Toolbar>
    </AppBar>
  );
};

export default Header;