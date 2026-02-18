import React, { useState } from "react";
import {
  Box,
  Collapse,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
  TextField,
  TablePagination,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ExpandTable from './ExpandTable'

function createData(id, name, age, location, contact) {
  return {
    id,
    name,
    age,
    location,
    contact,
    history: [
      { date: "2024-01-01", action: "Login" },
      { date: "2024-01-05", action: "Updated Profile" },
    ],
  };
}

// 🔥 20 rows create chesanu pagination test kosam
const rows = [
  createData(1, "Ravi", 25, "Hyderabad", "9000000001"),
  createData(2, "Sita", 28, "Bangalore", "9000000002"),
  createData(3, "Kiran", 22, "Chennai", "9000000003"),
  createData(4, "Anjali", 30, "Mumbai", "9000000004"),
  createData(5, "Rahul", 27, "Delhi", "9000000005"),
  createData(6, "Priya", 24, "Pune", "9000000006"),
  createData(7, "Arjun", 29, "Hyderabad", "9000000007"),
  createData(8, "Divya", 26, "Vizag", "9000000008"),
  createData(9, "Manoj", 31, "Kolkata", "9000000009"),
  createData(10, "Sneha", 23, "Jaipur", "9000000010"),
];

function Row({ row }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <TableRow>
        <TableCell sx={{ borderBottom: "none", width: 40 }}>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>

        <TableCell sx={{ borderBottom: "none" }}>{row.id}</TableCell>
        <TableCell sx={{ borderBottom: "none" }}>{row.name}</TableCell>
        <TableCell sx={{ borderBottom: "none" }}>{row.age}</TableCell>
        <TableCell sx={{ borderBottom: "none" }}>{row.location}</TableCell>
        <TableCell sx={{ borderBottom: "none" }}>{row.contact}</TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={6} sx={{ borderBottom: "none", p: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <ExpandTable history={row.history} />
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default function CollapsibleTable() {
  const [filters, setFilters] = useState({
    id: "",
    name: "",
    age: "",
    location: "",
    contact: "",
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8); // 🔥 1-8

  const filteredData = rows.filter((row) =>
    Object.keys(filters).every((key) =>
      row[key]
        .toString()
        .toLowerCase()
        .includes(filters[key].toLowerCase())
    )
  );

  const paginatedData = filteredData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper elevation={3}>
      <TableContainer>
        <Table
          sx={{
            "& .MuiTableCell-root": {
              borderBottom: "none",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: 40 }} />
              {["ID", "NAME", "AGE", "LOCATION", "CONTACT"].map((col) => (
                <TableCell key={col}>
                  <Typography fontWeight="bold">{col}</Typography>
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell />
              {["id", "name", "age", "location", "contact"].map((col) => (
                <TableCell key={col}>
                  <TextField
                    size="small"
                    value={filters[col]}
                    onChange={(e) =>
                      setFilters({ ...filters, [col]: e.target.value })
                    }
                    sx={{
                      "& .MuiInputBase-root": {
                        height: 30,
                        fontSize: 13,
                      },
                    }}
                  />
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedData.map((row) => (
              <Row key={row.id} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* 🔥 Pagination */}
      <TablePagination
        component="div"
        count={filteredData.length}
        page={page}
        onPageChange={(event, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[8]} // fixed 8 rows
        onRowsPerPageChange={() => {}}
      />
    </Paper>
  );
}