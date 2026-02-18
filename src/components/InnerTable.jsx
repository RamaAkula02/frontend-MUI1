import React, { useState } from "react";
import {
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

function createData(id, name, age, location, contact) {
  return {
    id,
    name,
    age,
    location,
    contact,
  };
}

const rows = [
  createData(1, "Ravi", 25, "Hyderabad", "9000000001"),
  createData(2, "Sita", 28, "Bangalore", "9000000002"),
  createData(3, "Kiran", 22, "Chennai", "9000000003"),
  createData(4, "Anjali", 30, "Mumbai", "9000000004"),
  createData(5, "Rahul", 27, "Delhi", "9000000005"),
  createData(6, "Priya", 24, "Pune", "9000000006"),
];

export default function CollapsibleTable() {
  const [filters, setFilters] = useState({
    id: "",
    name: "",
    age: "",
    location: "",
    contact: "",
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(8);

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
              <TableCell></TableCell>
              {["ID", "NAME", "AGE", "LOCATION", "CONTACT"].map((col) => (
                <TableCell key={col}>
                  <Typography fontWeight="light">{col}</Typography>
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell></TableCell>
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
              <TableRow key={row.id}>
                <TableCell></TableCell>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.age}</TableCell>
                <TableCell>{row.location}</TableCell>
                <TableCell>{row.contact}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredData.length}
        page={page}
        onPageChange={(event, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[8]}
      />
    </Paper>
  );
}