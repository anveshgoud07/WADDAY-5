import {
  useMemo,
  useState,
} from "react";

import {
  Box,
  IconButton,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import {
  Search,
  Visibility,
  Edit,
  Delete,
} from "@mui/icons-material";

import {
  employees,
} from "../../data/employees";

import StatusBadge from "../common/StatusBadge";

const EmployeeTable = () => {
  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(0);

  const [rowsPerPage, setRowsPerPage] =
    useState(5);

  const filteredEmployees =
    useMemo(() => {
      return employees.filter(
        (employee) =>
          employee.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          employee.id
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );
    }, [search]);

  const paginatedEmployees =
    filteredEmployees.slice(
      page * rowsPerPage,
      page * rowsPerPage +
        rowsPerPage
    );

  return (
    <Box
      sx={{
        borderRadius: "20px",
        overflow: "hidden",
        background:
          "rgba(15,23,42,.7)",
        border:
          "1px solid rgba(255,255,255,.08)",
      }}
    >
      <Box
        sx={{
          p: 3,
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700 }}
          >
            Employee Directory
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Manage and monitor your workforce
          </Typography>
        </Box>

        <TextField
          variant="outlined"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          slotProps={{
            input:{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
        }
          }}
        />
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                Employee ID
              </TableCell>

              <TableCell>
                Name
              </TableCell>

              <TableCell>
                Department
              </TableCell>

              <TableCell>
                Role
              </TableCell>

              <TableCell>
                Location
              </TableCell>

              <TableCell>
                Status
              </TableCell>

              <TableCell>
                Experience
              </TableCell>

              <TableCell>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedEmployees.map(
              (employee) => (
                <TableRow
                  key={employee.id}
                  hover
                >
                  <TableCell>
                    {employee.id}
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{ fontWeight: 600 }}
                    >
                      {employee.name}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    {employee.department}
                  </TableCell>

                  <TableCell>
                    {employee.role}
                  </TableCell>

                  <TableCell>
                    {employee.location}
                  </TableCell>

                  <TableCell>
                    <StatusBadge
                      status={
                        employee.status
                      }
                    />
                  </TableCell>

                  <TableCell>
                    {employee.experience}
                  </TableCell>

                  <TableCell>
                    <IconButton
                      size="small"
                    >
                      <Visibility />
                    </IconButton>

                    <IconButton
                      size="small"
                    >
                      <Edit />
                    </IconButton>

                    <IconButton
                      size="small"
                      color="error"
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              )
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={
          filteredEmployees.length
        }
        page={page}
        onPageChange={(_, newPage) =>
          setPage(newPage)
        }
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(
            parseInt(e.target.value, 10)
          );

          setPage(0);
        }}
        rowsPerPageOptions={[
          5,
          10,
          15,
        ]}
      />
    </Box>
  );
};

export default EmployeeTable;