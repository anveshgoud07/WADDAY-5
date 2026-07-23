import {
  Box,
  Grid,
} from "@mui/material";

import ChartCard from "./ChartCard";

import {
  workforceGrowthData,
  departmentData,
  employeeStatusData,
  skillCoverageData,
} from "../../data/charts";

const AnalyticsCharts = () => {
  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ mb: 3 }}>
        <h2
          style={{
            margin: 0,
            color: "#FFFFFF",
            fontWeight: 700,
          }}
        >
          Workforce Analytics
        </h2>

        <p
          style={{
            marginTop: 8,
            color:
              "rgba(255,255,255,0.55)",
          }}
        >
          Monitor workforce trends,
          department distribution,
          employee status, and skill
          coverage.
        </p>
      </Box>

      <Grid
        container
        spacing={3}
      >
        {/* Workforce Growth */}
        <Grid
          size={{
            xs: 12,
            lg: 8,
          }}
        >
          <ChartCard
            title="Workforce Growth Trend"
            subtitle="Employee headcount over the last six months"
            type="line"
            data={workforceGrowthData}
            dataKey="employees"
            xKey="month"
          />
        </Grid>

        {/* Department Headcount */}
        <Grid
          size={{
            xs: 12,
            lg: 4,
          }}
        >
          <ChartCard
            title="Department Headcount"
            subtitle="Employees by department"
            type="bar"
            data={departmentData}
            dataKey="employees"
            xKey="department"
          />
        </Grid>

        {/* Employee Status */}
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <ChartCard
            title="Employee Status"
            subtitle="Current workforce status distribution"
            type="pie"
            data={employeeStatusData}
            dataKey="employees"
            xKey="status"
          />
        </Grid>

        {/* Skill Coverage */}
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <ChartCard
            title="Skill Coverage"
            subtitle="Workforce capability coverage by skill"
            type="bar"
            data={skillCoverageData}
            dataKey="coverage"
            xKey="skill"
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsCharts;