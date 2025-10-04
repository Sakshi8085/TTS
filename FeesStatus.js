import React, { useState } from "react";

export default function FeesStatus() {
  const [filter, setFilter] = useState("Fees Refund");
  const [search, setSearch] = useState("");

  const columns = [
    "Reg No",
    "Student Name",
    "Mobile No",
    "Total Fees",
    "Fees Due",
    "Total Paid",
    "Due Date",
    "Fees Refund",
    "Status",
    "Course",
    "Actions",
  ];

  return (
    <div className="fees-container">
      {/* ✅ Embedded CSS */}
      <style>{`
        /* Page container */
        .fees-container {
          background: #fff;
          border-radius: 8px;
          padding: 20px 25px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
          max-width: 100%;
          margin: 30px auto;
          overflow-x: auto;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        /* Title */
        .fees-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #333;
          border-left: 4px solid #007bff;
          padding-left: 10px;
          margin-bottom: 20px;
        }

        /* Filter & Search */
        .filter-section {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
          margin-bottom: 20px;
        }

        .filter-select,
        .search-input {
          padding: 8px 12px;
          border-radius: 5px;
          border: 1px solid #ccc;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .filter-select:focus,
        .search-input:focus {
          border-color: #007bff;
        }

        /* Export buttons */
        .export-buttons {
          display: flex;
          gap: 6px;
          margin-left: auto;
        }

        .export-buttons button {
          background: #007bff;
          color: white;
          border: none;
          padding: 8px 12px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 0.85rem;
          transition: 0.2s;
        }

        .export-buttons button:hover {
          background: #0056b3;
        }

        /* Table */
        .table-wrapper {
          overflow-x: auto;
        }

        .fees-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 800px;
        }

        .fees-table th,
        .fees-table td {
          border: 1px solid #ddd;
          text-align: left;
          padding: 10px;
          font-size: 0.9rem;
        }

        .fees-table th {
          background-color: #f4f6f9;
          font-weight: 600;
          color: #444;
        }

        .no-data {
          text-align: center;
          color: #888;
          padding: 20px;
        }

        /* Pagination */
        .pagination {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 15px;
          font-size: 0.9rem;
          color: #555;
        }

        .page-controls button {
          background: #f4f4f4;
          border: 1px solid #ccc;
          border-radius: 4px;
          padding: 5px 10px;
          cursor: pointer;
        }

        .page-controls button:hover {
          background: #e8e8e8;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .filter-section {
            flex-direction: column;
            align-items: stretch;
          }

          .export-buttons {
            justify-content: flex-start;
          }

          .fees-table th,
          .fees-table td {
            font-size: 0.8rem;
          }
        }
      `}</style>

      {/* ✅ Title */}
      <h2 className="fees-title">Fees Status</h2>

      {/* ✅ Filter Section */}
      <div className="filter-section">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option>Reg No</option>
          <option>Student Name</option>
          <option>Mobile No</option>
          <option>Total Fees</option>
          <option>Fees Due</option>
          <option>Total Paid</option>
          <option>Due Date</option>
          <option>Fees Refund</option>
          <option>Payment Status</option>
          <option>Course Name</option>
          <option>Search Using</option>
        </select>

        <input
          type="text"
          className="search-input"
          placeholder={`Search By ${filter}`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="export-buttons">
          <button>Copy</button>
          <button>Excel</button>
          <button>CSV</button>
          <button>PDF</button>
        </div>
      </div>

      {/* ✅ Table */}
      <div className="table-wrapper">
        <table className="fees-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={columns.length} className="no-data">
                No data available in table
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ✅ Pagination */}
      <div className="pagination">
        <span>Showing 0 to 0 of 0 entries</span>
        <div className="page-controls">
          <button>Previous</button>
          <button>Next</button>
        </div>
      </div>
    </div>
  );
}
