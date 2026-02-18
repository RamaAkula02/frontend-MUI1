import React, { useState } from "react";
import { mainData } from "../data/tableData";
import ExpandTable from "./ExpandTable";
import "../styles/table.css";

function MainTable() {
  

  const [filters, setFilters] = useState({
    id: "",
    name: "",
    age: "",
    location: "",
    contact: ""
  });

  const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc"
  });

  const [page, setPage] = useState(1);
  const [openRow, setOpenRow] = useState(null);

  const itemsPerPage = 2;

  // ✅ Handle Filtering
  const handleFilterChange = (e, key) => {
    setFilters({
      ...filters,
      [key]: e.target.value
    });
    setPage(1);
  };

  // ✅ Handle Sorting Toggle
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // ✅ Apply Filtering
  const filteredData = mainData.filter(row =>
    Object.keys(filters).every(key =>
      row[key]
        .toString()
        .toLowerCase()
        .includes(filters[key].toLowerCase())
    )
  );

  // ✅ Apply Sorting
  const sortedData = [...filteredData].sort((a, b) => {
    if (typeof a[sortConfig.key] === "number") {
      return sortConfig.direction === "asc"
        ? a[sortConfig.key] - b[sortConfig.key]
        : b[sortConfig.key] - a[sortConfig.key];
    } else {
      return sortConfig.direction === "asc"
        ? a[sortConfig.key].localeCompare(b[sortConfig.key])
        : b[sortConfig.key].localeCompare(a[sortConfig.key]);
    }
  });

  // ✅ Pagination
  const paginated = sortedData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="table-container">
      <h2>Main Table</h2>

      <table>
        <thead>
          <tr>
            <th></th>

            <th onClick={() => handleSort("id")}>
              ID {sortConfig.key === "id" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>

            <th onClick={() => handleSort("name")}>
              Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>

            <th onClick={() => handleSort("age")}>
              Age {sortConfig.key === "age" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>

            <th onClick={() => handleSort("location")}>
              Location {sortConfig.key === "location" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>

            <th onClick={() => handleSort("contact")}>
              Contact {sortConfig.key === "contact" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
          </tr>

          {/* ✅ Filter Row */}
          <tr className="filter-row">
            <th></th>
            <th>
              <input
                placeholder="Filter ID"
                value={filters.id}
                onChange={(e) => handleFilterChange(e, "id")}
              />
            </th>
            <th>
              <input
                placeholder="Filter Name"
                value={filters.name}
                onChange={(e) => handleFilterChange(e, "name")}
              />
            </th>
            <th>
              <input
                placeholder="Filter Age"
                value={filters.age}
                onChange={(e) => handleFilterChange(e, "age")}
              />
            </th>
            <th>
              <input
                placeholder="Filter Location"
                value={filters.location}
                onChange={(e) => handleFilterChange(e, "location")}
              />
            </th>
            <th>
              <input
                placeholder="Filter Contact"
                value={filters.contact}
                onChange={(e) => handleFilterChange(e, "contact")}
              />
            </th>
          </tr>
        </thead>

        <tbody>
          {paginated.map(row => (
            <React.Fragment key={row.id}>
              <tr>
                <td>
                  <button onClick={() =>
                    setOpenRow(openRow === row.id ? null : row.id)
                  }>
                    {openRow === row.id ? "▲" : "▼"}
                  </button>
                </td>

                <td>{row.id}</td>
                <td>{row.name}</td>
                <td>{row.age}</td>
                <td>{row.location}</td>
                <td>{row.contact}</td>
              </tr>

              {openRow === row.id && (
                <tr>
                  <td colSpan="6">
                    <div className="expand-layer">
                      <ExpandTable />
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <button
          disabled={page * itemsPerPage >= sortedData.length}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default MainTable;