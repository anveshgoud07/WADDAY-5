import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import {
  FilterAlt,
  RestartAlt,
} from "@mui/icons-material";

import { useState } from "react";

const FilterPanel = () => {
  const [filters, setFilters] =
    useState({
      department: "",
      role: "",
      location: "",
      status: "",
      date: "",
    });

  const handleChange = (
    field: string,
    value: string
  ) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      department: "",
      role: "",
      location: "",
      status: "",
      date: "",
    });
  };

  return (
    <Box
      sx={{
        p: 3,
        borderRadius: "20px",
        background:
          "rgba(15,23,42,.7)",
        border:
          "1px solid rgba(255,255,255,.08)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: 3,
        }}
      >
        <FilterAlt
          sx={{ color: "#A78BFA" }}
        />

        <Typography
          variant="h6"
          sx={{ fontWeight: 700 }}
        >
          Workforce Filters
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(5, 1fr)",
          },
          gap: 2,
        }}
      >
        <TextField
          select
          label="Department"
          value={filters.department}
          onChange={(e) =>
            handleChange(
              "department",
              e.target.value
            )
          }
        >
          <MenuItem value="">
            All Departments
          </MenuItem>

          <MenuItem value="Engineering">
            Engineering
          </MenuItem>

          <MenuItem value="Finance">
            Finance
          </MenuItem>

          <MenuItem value="Human Resources">
            Human Resources
          </MenuItem>
        </TextField>

        <TextField
          select
          label="Role"
          value={filters.role}
          onChange={(e) =>
            handleChange(
              "role",
              e.target.value
            )
          }
        >
          <MenuItem value="">
            All Roles
          </MenuItem>

          <MenuItem value="Developer">
            Developer
          </MenuItem>

          <MenuItem value="Manager">
            Manager
          </MenuItem>

          <MenuItem value="Analyst">
            Analyst
          </MenuItem>
        </TextField>

        <TextField
          select
          label="Location"
          value={filters.location}
          onChange={(e) =>
            handleChange(
              "location",
              e.target.value
            )
          }
        >
          <MenuItem value="">
            All Locations
          </MenuItem>

          <MenuItem value="Hyderabad">
            Hyderabad
          </MenuItem>

          <MenuItem value="Bangalore">
            Bangalore
          </MenuItem>

          <MenuItem value="Chennai">
            Chennai
          </MenuItem>
        </TextField>

        <TextField
          select
          label="Status"
          value={filters.status}
          onChange={(e) =>
            handleChange(
              "status",
              e.target.value
            )
          }
        >
          <MenuItem value="">
            All Status
          </MenuItem>

          <MenuItem value="Active">
            Active
          </MenuItem>

          <MenuItem value="Away">
            Away
          </MenuItem>

          <MenuItem value="On Leave">
            On Leave
          </MenuItem>
        </TextField>

        <TextField
          type="date"
          label="Date Range"
          slotProps={{
            inputLabel: {
              shrink: true,
            }
          }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          mt: 3,
        }}
      >
        <Button
          variant="outlined"
          startIcon={<RestartAlt />}
          onClick={resetFilters}
        >
          Reset
        </Button>

        <Button
          variant="contained"
          startIcon={<FilterAlt />}
          sx={{
            background:
              "linear-gradient(135deg,#7C3AED,#2563EB)",
          }}
        >
          Apply Filters
        </Button>
      </Box>
    </Box>
  );
};

export default FilterPanel;