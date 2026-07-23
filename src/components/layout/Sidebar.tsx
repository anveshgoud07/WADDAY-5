import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";

import {
  Dashboard,
  Groups,
  Analytics,
  Psychology,
  Assessment,
  Settings,
  Logout,
} from "@mui/icons-material";

interface Props {
  mobileOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    label: "Dashboard",
    icon: <Dashboard />,
  },
  {
    label: "Workforce",
    icon: <Groups />,
  },
  {
    label: "Analytics",
    icon: <Analytics />,
  },
  {
    label: "Skills",
    icon: <Psychology />,
  },
  {
    label: "Reports",
    icon: <Assessment />,
  },
  {
    label: "Settings",
    icon: <Settings />,
  },
];

const Sidebar = ({
  mobileOpen,
  onClose,
}: Props) => {
  const drawerContent = (
    <Box
      sx={{
        width: 260,
        height: "100%",
        p: 2,
        background:
          "linear-gradient(180deg, #0B1020 0%, #111827 100%)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          p: 2,
          mb: 3,
        }}
      >
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, #7C3AED, #06B6D4)",
            boxShadow:
              "0 8px 30px rgba(124,58,237,.4)",
          }}
        >
          ✦
        </Box>

        <Box>
          <Typography
            sx={{ fontWeight: 800 }}
          >
            WORKFORCE
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            ANALYTICS
          </Typography>
        </Box>
      </Box>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ px: 2 }}
      >
        MAIN MENU
      </Typography>

      <List>
        {menuItems.map((item, index) => (
          <ListItemButton
            key={item.label}
            selected={index === 0}
            onClick={onClose}
            sx={{
              borderRadius: "14px",
              mb: 0.7,

              "&.Mui-selected": {
                background:
                  "linear-gradient(135deg, rgba(124,58,237,.35), rgba(6,182,212,.15))",

                border:
                  "1px solid rgba(139,92,246,.3)",
              },

              "&:hover": {
                backgroundColor:
                  "rgba(255,255,255,.06)",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color:
                  index === 0
                    ? "#A78BFA"
                    : "#94A3B8",
                minWidth: 42,
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.label}
            />
          </ListItemButton>
        ))}
      </List>

      <Divider
        sx={{
          my: 3,
          borderColor:
            "rgba(255,255,255,.08)",
        }}
      />

      <ListItemButton
        sx={{
          borderRadius: "14px",
          color: "#F43F5E",
        }}
      >
        <ListItemIcon
          sx={{ color: "#F43F5E" }}
        >
          <Logout />
        </ListItemIcon>

        <ListItemText primary="Logout" />
      </ListItemButton>
    </Box>
  );

  return (
    <>
      <Box
        sx={{
          display: {
            xs: "none",
            md: "block",
          },
          width: 260,
          flexShrink: 0,
        }}
      >
        {drawerContent}
      </Box>

      <Drawer
        open={mobileOpen}
        onClose={onClose}
        sx={{
          display: {
            xs: "block",
            md: "none",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;