import {
  Box,
  Typography,
} from "@mui/material";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";

import {
  employeeDistributionData,
  departmentAnalyticsData,
  hiringTrendsData,
  attritionTrendsData,
} from "../../data/charts";

interface ChartCardProps {
  title: string;
  subtitle: string;
  type: "pie" | "bar" | "line" | "area";
}

const CHART_COLORS = [
  "#8B5CF6",
  "#06B6D4",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
];

const ChartCard = ({
  title,
  subtitle,
  type,
}: ChartCardProps) => {
  const renderChart = () => {
    /* ================================
       EMPLOYEE DISTRIBUTION
       PIE / DONUT CHART
    ================================= */

    if (type === "pie") {
      return (
        <ResponsiveContainer
          width="100%"
          height={250}
        >
          <PieChart>
            <Pie
              data={
                employeeDistributionData
              }
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={4}
              stroke="none"
            >
              {employeeDistributionData.map(
                (_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      CHART_COLORS[
                        index %
                          CHART_COLORS.length
                      ]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip
              contentStyle={{
                background:
                  "#111827",
                border:
                  "1px solid rgba(139,92,246,.4)",
                borderRadius:
                  "12px",
                color: "#fff",
              }}
            />

            <Legend
              verticalAlign="bottom"
              height={36}
              wrapperStyle={{
                fontSize: "12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      );
    }

    /* ================================
       DEPARTMENT ANALYTICS
       BAR CHART
    ================================= */

    if (type === "bar") {
      return (
        <ResponsiveContainer
          width="100%"
          height={250}
        >
          <BarChart
            data={
              departmentAnalyticsData
            }
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 5,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,.08)"
            />

            <XAxis
              dataKey="department"
              tick={{
                fill: "#94A3B8",
                fontSize: 11,
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{
                fill: "#94A3B8",
                fontSize: 11,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                background:
                  "#111827",
                border:
                  "1px solid rgba(139,92,246,.4)",
                borderRadius:
                  "12px",
                color: "#fff",
              }}
            />

            <Bar
              dataKey="employees"
              name="Employees"
              fill="#8B5CF6"
              radius={[
                8,
                8,
                0,
                0,
              ]}
              barSize={35}
            />
          </BarChart>
        </ResponsiveContainer>
      );
    }

    /* ================================
       HIRING TRENDS
       LINE CHART
    ================================= */

    if (type === "line") {
      return (
        <ResponsiveContainer
          width="100%"
          height={250}
        >
          <LineChart
            data={hiringTrendsData}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 5,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,.08)"
            />

            <XAxis
              dataKey="month"
              tick={{
                fill: "#94A3B8",
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{
                fill: "#94A3B8",
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                background:
                  "#111827",
                border:
                  "1px solid rgba(6,182,212,.4)",
                borderRadius:
                  "12px",
                color: "#fff",
              }}
            />

            <Line
              type="monotone"
              dataKey="hires"
              name="New Hires"
              stroke="#06B6D4"
              strokeWidth={4}
              dot={{
                r: 5,
                fill: "#06B6D4",
                strokeWidth: 2,
                stroke:
                  "#0F172A",
              }}
              activeDot={{
                r: 8,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      );
    }

    /* ================================
       ATTRITION TRENDS
       AREA CHART
    ================================= */

    if (type === "area") {
      return (
        <ResponsiveContainer
          width="100%"
          height={250}
        >
          <AreaChart
            data={
              attritionTrendsData
            }
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 5,
            }}
          >
            <defs>
              <linearGradient
                id="attritionGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#F43F5E"
                  stopOpacity={0.5}
                />

                <stop
                  offset="95%"
                  stopColor="#F43F5E"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,.08)"
            />

            <XAxis
              dataKey="month"
              tick={{
                fill: "#94A3B8",
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{
                fill: "#94A3B8",
              }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) =>
                `${value}%`
              }
            />

            <Tooltip
              formatter={(
                value
              ) => [
                `${value}%`,
                "Attrition",
              ]}
              contentStyle={{
                background:
                  "#111827",
                border:
                  "1px solid rgba(244,63,94,.4)",
                borderRadius:
                  "12px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="attrition"
              name="Attrition Rate"
              stroke="#F43F5E"
              strokeWidth={3}
              fill="url(#attritionGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      );
    }

    return null;
  };

  return (
    <Box
      sx={{
        p: 3,
        minHeight: 350,
        height: "100%",
        borderRadius: "20px",

        background:
          "linear-gradient(145deg, rgba(15,23,42,.92), rgba(15,23,42,.65))",

        backdropFilter:
          "blur(20px)",

        border:
          "1px solid rgba(255,255,255,.08)",

        boxShadow:
          "0 20px 50px rgba(0,0,0,.2)",

        transition:
          "all .3s ease",

        "&:hover": {
          transform:
            "translateY(-4px)",

          borderColor:
            "rgba(139,92,246,.3)",

          boxShadow:
            "0 25px 60px rgba(124,58,237,.15)",
        },
      }}
    >
      <Typography
        variant="h6"
        
        sx={{fontWeight: 700,
          color: "#F8FAFC",
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mb: 2,
          mt: 0.5,
        }}
      >
        {subtitle}
      </Typography>

      <Box
        sx={{
          width: "100%",
          height: 260,
        }}
      >
        {renderChart()}
      </Box>
    </Box>
  );
};

export default ChartCard;