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
  TablePagination,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

/* ------------------ DATA ------------------ */

const rows = [
  { id: 101, name: "Ravi", age: 23, location: "Hyd", contact: "9506789345" },
  { id: 102, name: "Suresh", age: 25, location: "Bangalore", contact: "9067893567" },
  { id: 103, name: "Mahesh", age: 22, location: "Chennai", contact: "9876543210" },
  { id: 104, name: "Naresh", age: 24, location: "Pune", contact: "9123456789" },
  { id: 105, name: "Ganesh", age: 26, location: "Delhi", contact: "9987654321" },
  { id: 106, name: "Sanjay", age: 21, location: "Mumbai", contact: "9876543210" },
  { id: 107, name: "Vijay", age: 27, location: "Kolkata", contact: "9876543210" },
  { id: 108, name: "Ajay", age: 23, location: "Hyd", contact: "9876543210" },
  { id: 109, name: "Rohit", age: 24, location: "Bangalore", contact: "9876543210" },
  { id: 110, name: "Amit", age: 22, location: "Chennai", contact: "9876543210" },
];

/* ------------------ ROW COMPONENT ------------------ */

function Row({ row }) {
  const [open, setOpen] = useState(false);
  const [innerOpen, setInnerOpen] = useState(false);

  const [innerFilters, setInnerFilters] = useState({
    id: "",
    name: "",
    age: "",
    location: "",
    contact: "",
  });

  const filteredInnerRow = [row].filter(
    (r) =>
      r.id.toString().includes(innerFilters.id) &&
      r.name.toLowerCase().includes(innerFilters.name.toLowerCase()) &&
      r.age.toString().includes(innerFilters.age) &&
      r.location.toLowerCase().includes(innerFilters.location.toLowerCase()) &&
      r.contact.includes(innerFilters.contact)
  );

  const [innerRows, setInnerRows] = useState({
    id: "",
    name: "",
    age: "",
    location: "",
    contact: "",
  });

  const innerRowChangeHandler = [row].filter(
    (r) =>
      r.id.toString().includes(innerRows.id) &&
      r.name.toLowerCase().includes(innerRows.name.toLowerCase()) &&
      r.age.toString().includes(innerRows.age) &&
      r.location.toLowerCase().includes(innerRows.location.toLowerCase()) &&
      r.contact.includes(innerRows.contact)
  );

  return (
    <>
      {/* Main Row */}
      <TableRow
        sx={{
          "&:hover": { backgroundColor: "#fafafa" },
        }}
      >
        <TableCell>
          <IconButton
            size="small"
            sx={{ color: "#555" }}
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell>{row.id}</TableCell>
        <TableCell>{row.name}</TableCell>
        <TableCell align="right">{row.age}</TableCell>
        <TableCell align="right">{row.location}</TableCell>
        <TableCell align="right">{row.contact}</TableCell>
      </TableRow>

      {/* Expanded Row */}
      <TableRow>
        <TableCell
          colSpan={6}
          sx={{
            paddingBottom: 0,
            paddingTop: 0,
            backgroundColor: "#fafafa",
          }}
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ m: 2 }}>
              <Typography variant="h6" gutterBottom>
                Details
              </Typography>

              <Table
                size="small"
                sx={{
                  "& .MuiTableCell-head": {
                    backgroundColor: "#eeeeee",
                    fontWeight: 600,
                  },
                }}
              >
                <TableHead>
                  <TableRow>
                    <TableCell />
                    <TableCell>ID</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Age</TableCell>
                    <TableCell>Location</TableCell>
                    <TableCell>Contact</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredInnerRow.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={() => setInnerOpen(!innerOpen)}
                        >
                          {innerOpen ? (
                            <KeyboardArrowUp />
                          ) : (
                            <KeyboardArrowDown />
                          )}
                        </IconButton>
                      </TableCell>
                      <TableCell>{r.id}</TableCell>
                      <TableCell>{r.name}</TableCell>
                      <TableCell>{r.age}</TableCell>
                      <TableCell>{r.location}</TableCell>
                      <TableCell>{r.contact}</TableCell>
                      <TableCell>Edit</TableCell>
                    </TableRow>
                  ))}

                  {innerOpen &&
                    innerRowChangeHandler.map((r) => (
                      <TableRow key={"inner-" + r.id}>
                        <TableCell colSpan={7}>
                          <Collapse in={innerOpen} timeout="auto" unmountOnExit>
                            <Box sx={{ m: 2 }}>
                              <Typography variant="subtitle1">
                                Inner Details
                              </Typography>
                            </Box>
                          </Collapse>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

/* ------------------ MAIN COMPONENT ------------------ */

export default function App() {
  const [filters, setFilters] = useState({
    id: "",
    name: "",
    age: "",
    location: "",
    contact: "",
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const filteredRows = rows.filter(
    (row) =>
      row.id.toString().includes(filters.id) &&
      row.name.toLowerCase().includes(filters.name.toLowerCase()) &&
      row.age.toString().includes(filters.age) &&
      (filters.location === "" || row.location === filters.location) &&
      row.contact.includes(filters.contact)
  );

  const paginatedRows = filteredRows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper
      elevation={3}
      sx={{
        borderRadius: 2,
        overflow: "hidden",
        p: 2,
      }}
    >
      <Typography variant="h5" sx={{ mb: 2 }}>
        Expand Table with Inner Filters
      </Typography>

      <TableContainer>
        <Table
          sx={{
            minWidth: 650,
            "& .MuiTableCell-head": {
              backgroundColor: "#f5f5f5",
              fontWeight: "bold",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Contact</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.map((row) => (
              <Row key={row.id} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>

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