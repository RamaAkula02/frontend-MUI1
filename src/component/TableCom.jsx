import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Collapse,
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  TablePagination
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

const rows = [
  { id: 101, name: "Ravi", age: 23, location: "Hyd", contact: "9506789345" },
  { id: 102, name: "Suresh", age: 25, location: "Bangalore", contact: "9067893567" },
  { id: 103, name: "Mahesh", age: 22, location: "Chennai", contact: "9876543210" },
  { id: 104, name: "Naresh", age: 24, location: "Pune", contact: "9123456789" },
  { id: 105, name: "Ganesh", age: 26, location: "Delhi", contact: "9987654321" },
  { id: 106, name: "Sanjay", age: 21, location: "Mumbai", contact: "9876543210" },
  { id: 107, name: "Vijay", age: 27, location: "Kolkata", contact: "9876543210" },
  { id: 108, name: "Ajay", age: 23, location: "Hyderabad", contact: "9876543210" },
  { id: 109, name: "Rohit", age: 24, location: "Bangalore", contact: "9876543210" },
  { id: 110, name: "Amit", age: 22, location: "Chennai", contact: "9876543210" }
];

function Row({ row }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <TableRow>
        <TableCell>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell>{row.id}</TableCell>
        <TableCell>{row.name}</TableCell>
        <TableCell>{row.age}</TableCell>
        <TableCell>{row.location}</TableCell>
        <TableCell>{row.contact}</TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={6} sx={{ p: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box m={2}>
              <Typography variant="subtitle1">Details</Typography>
              <Typography>Name: {row.name}</Typography>
              <Typography>Age: {row.age}</Typography>
              <Typography>Location: {row.location}</Typography>
              <Typography>Contact: {row.contact}</Typography>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default function App() {
  const [filters, setFilters] = useState({
    id: "",
    name: "",
    age: "",
    location: "",
    contact: ""
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const filteredRows = rows.filter((row) =>
    row.id.toString().includes(filters.id) &&
    row.name.toLowerCase().includes(filters.name.toLowerCase()) &&
    row.age.toString().includes(filters.age) &&
    (filters.location === "" || row.location === filters.location) &&
    row.contact.includes(filters.contact)
  );

  // Pagination Logic
  const paginatedRows = filteredRows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper>
      <Typography variant="h5" sx={{ p: 2 }}>
        Expand Table
      </Typography>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>
                ID
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Search ID"
                  onChange={(e) =>
                    setFilters({ ...filters, id: e.target.value })
                  }
                />
              </TableCell>

              <TableCell>
                Name
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Search Name"
                  onChange={(e) =>
                    setFilters({ ...filters, name: e.target.value })
                  }
                />
              </TableCell>

              <TableCell>
                Age
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Search Age"
                  onChange={(e) =>
                    setFilters({ ...filters, age: e.target.value })
                  }
                />
              </TableCell>

              <TableCell>
                Location
                <Select
                  size="small"
                  fullWidth
                  defaultValue="Select Location"
                  onChange={(e) =>
                    setFilters({ ...filters, location: e.target.value })
                  }
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="Hyd">Hyd</MenuItem>
                  <MenuItem value="Bangalore">Bangalore</MenuItem>
                  <MenuItem value="Chennai">Chennai</MenuItem>
                  <MenuItem value="Pune">Pune</MenuItem>
                  <MenuItem value="Delhi">Delhi</MenuItem>
                </Select>
              </TableCell>

              <TableCell>
                Contact
                <TextField 
                    size="small"
                    fullWidth
                    placeholder="Search Contact"
                    onChange={(e) => setFilters({ ...filters, contact: e.target.value })}
                />
                </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.map((row) => (
              <Row key={row.id} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination Component */}
      <TablePagination
        component="div"
        count={filteredRows.length}
        page={page}
        onPageChange={(event, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(parseInt(event.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Paper>
  );
}
