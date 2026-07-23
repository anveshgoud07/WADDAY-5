import {
  Box,
  Grid,
  Typography,
} from "@mui/material";

import KpiGrid from "../components/dashboard/KpiGrid";
import FilterPanel from "../components/dashboard/FilterPanel";
import ChartCard from "../components/dashboard/ChartCard";
import RecentActivities from "../components/dashboard/RecentActivities";
import EmployeeTable from "../components/dashboard/EmployeeTable";

const Dashboard = () => {
  return (
    <Box>
      {/* PAGE HEADER */}

      <Box
        sx={{
          mb: 4,
        }}
      >
        <Typography
          variant="h4"
          
          sx={{fontWeight:800,
            background:
              "linear-gradient(135deg,#C4B5FD,#67E8F9)",
            WebkitBackgroundClip:
              "text",
            WebkitTextFillColor:
              "transparent",
          }}
        >
          Workforce Overview
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          Monitor your workforce,
          employee performance and
          organizational trends.
        </Typography>
      </Box>

      {/* KPI CARDS */}

      <KpiGrid />

      {/* CHARTS + ACTIVITIES */}

      <Grid
        container
        spacing={2}
        sx={{ mt: 1 }}
      >
        <Grid
         size={{
            xs:12,
            lg:8,
          }}
        >
          <Grid
            container
            spacing={2}
          >
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <ChartCard
              title="Employee Distribution"
              subtitle="Workforce distribution across departments"
              type="pie"
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <ChartCard
                title="Department Analytics"
                subtitle="Employee count by department"
                type="bar"
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <ChartCard
                title="Hiring Trends"
                subtitle="Monthly hiring activity"
                type="line"
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <ChartCard
                title="Attrition Trends"
                subtitle="Monthly attrition rate"
                type="area"
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid
          size={{
            xs: 12,
            lg: 4,
          }}
        >
          <RecentActivities />
        </Grid>
      </Grid>

      {/* FILTERS */}

      <Box sx={{ mt: 4 }}>
        <FilterPanel />
      </Box>

      {/* EMPLOYEE TABLE */}

      <Box sx={{ mt: 4 }}>
        <EmployeeTable />
      </Box>
    </Box>
  );
};

export default Dashboard;