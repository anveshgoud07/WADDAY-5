import {
  Box,
  Typography,
} from "@mui/material";

import {
  PersonAdd,
  School,
  Assessment,
  Business,
} from "@mui/icons-material";

import { activities } from "../../data/activities";

const RecentActivities = () => {
  const getIcon = (
    type: string
  ) => {
    switch (type) {
      case "employee":
        return <PersonAdd />;

      case "training":
        return <School />;

      case "report":
        return <Assessment />;

      default:
        return <Business />;
    }
  };

  return (
    <Box
      sx={{
        p: 3,
        borderRadius: "20px",
        height: "100%",
        background:
          "rgba(15,23,42,.7)",
        border:
          "1px solid rgba(255,255,255,.08)",
      }}
    >
      <Typography
        variant="h6"
        sx={{ fontWeight: 700, mb: 3 }}
      >
        Recent Activities
      </Typography>

      {activities.map(
        (activity) => (
          <Box
            key={activity.id}
            sx={{
              display: "flex",
              gap: 2,
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                color: "#A78BFA",
                background:
                  "rgba(124,58,237,.15)",
              }}
            >
              {getIcon(activity.type)}
            </Box>

            <Box>
              <Typography
                sx={{ fontWeight: 600 }}
              >
                {activity.title}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {activity.description}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {activity.time}
              </Typography>
            </Box>
          </Box>
        )
      )}
    </Box>
  );
};

export default RecentActivities;