import {
  Box,
  CardContent,
  Typography,
} from "@mui/material";

import {
  TrendingUp,
  TrendingDown,
} from "@mui/icons-material";

import type { KpiModel } from "../../models/Kpi";

interface Props {
  kpi: KpiModel;
}

const gradients: Record<
  string,
  string
> = {
  purple:
    "linear-gradient(135deg,#7C3AED,#4F46E5)",

  cyan:
    "linear-gradient(135deg,#06B6D4,#2563EB)",

  rose:
    "linear-gradient(135deg,#F43F5E,#DB2777)",

  orange:
    "linear-gradient(135deg,#F59E0B,#F97316)",

  green:
    "linear-gradient(135deg,#10B981,#059669)",

  blue:
    "linear-gradient(135deg,#3B82F6,#6366F1)",
};

const KpiCard = ({ kpi }: Props) => {
  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: "22px",
        p: 0.2,
        background:
          gradients[kpi.gradient],

        transition:
          "all .3s ease",

        "&:hover": {
          transform:
            "translateY(-6px)",
          boxShadow:
            "0 20px 50px rgba(124,58,237,.25)",
        },
      }}
    >
      <Box
        sx={{
          height: "100%",
          borderRadius: "21px",
          background:
            "rgba(10,15,30,.88)",
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent:
                "space-between",
            }}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "14px",
                background:
                  gradients[kpi.gradient],
              }}
            >
              {kpi.icon}
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                color:
                  kpi.trend === "up"
                    ? "#10B981"
                    : "#F43F5E",
              }}
            >
              {kpi.trend === "up" ? (
                <TrendingUp
                  fontSize="small"
                />
              ) : (
                <TrendingDown
                  fontSize="small"
                />
              )}

              <Typography
                variant="body2"
                sx={{ fontWeight: 700 }}
              >
                {kpi.percentage}
              </Typography>
            </Box>
          </Box>

          <Typography
            color="text.secondary"
            sx={{
              mt: 3,
              mb: 1,
            }}
          >
            {kpi.title}
          </Typography>

          <Typography
            variant="h4"
            sx={{ fontWeight: 800 }}
          >
            {kpi.value}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            Compared with last month
          </Typography>
        </CardContent>
      </Box>
    </Box>
  );
};

export default KpiCard;