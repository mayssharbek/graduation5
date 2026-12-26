
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiBell,
  FiUser,
  FiSearch,
  FiMapPin,
  FiPlus,
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import { useWarehouses } from "../context/WarehousesContext";
import { getWarehouses } from "../services/warehouseService";

import StatsCards from "../Component/StatsCards";
import warehouseImage from "../assets/warehouse-illustration.jpg";
import "./WarehousesPage.css";

function WarehousesPage() {
  const navigate = useNavigate();

  const {
    warehouses = [],
    deleteWarehouse,
  } = useWarehouses();

  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [statusFilter, setStatusFilter] = useState("All Status");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Pagination Response
  const [paginationData, setPaginationData] = useState({
    data: [],
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: 0,
  });

  const [isLoading, setIsLoading] = useState(true);

  // Get warehouses from Service
  useEffect(() => {
    let isMounted = true;

    const fetchWarehouses = async () => {
      try {
        setIsLoading(true);

        const response = await getWarehouses({
          warehouses,
          page: currentPage,
          perPage: pageSize,
          search: searchTerm,
          location: locationFilter,
          status: statusFilter,
        });

        if (isMounted) {
          setPaginationData(response);

          if (response.current_page !== currentPage) {
            setCurrentPage(response.current_page);
          }
        }
      } catch (error) {
        console.error("Error loading warehouses:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchWarehouses();

    return () => {
      isMounted = false;
    };
  }, [
    warehouses,
    currentPage,
    pageSize,
    searchTerm,
    locationFilter,
    statusFilter,
  ]);

  // Pagination Data
  const displayedWarehouses = paginationData.data;
  const totalPages = paginationData.last_page;
  const totalWarehouses = paginationData.total;

  const startIndex =
    totalWarehouses === 0
      ? 0
      : (currentPage - 1) * pageSize;

  // Display up to 5 page numbers
  const pageNumbers = Array.from(
    { length: Math.min(totalPages, 5) },
    (_, index) => {
      const startPage = Math.max(
        1,
        Math.min(currentPage - 2, totalPages - 4)
      );

      return startPage + index;
    }
  );

  // Get unique locations
  const locations = [
    ...new Set(
      warehouses.map((warehouse) => warehouse.location)
    ),
  ].filter(Boolean);

  // Delete Warehouse
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this warehouse?"
    );

    if (confirmed) {
      deleteWarehouse(id);
    }
  };

  // Previous Page
  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  // Next Page
  const handleNext = () => {
    setCurrentPage((prev) =>
      Math.min(totalPages, prev + 1)
    );
  };

  return (
    <div className="warehouses-page">

      {/* Top Bar */}
      <div className="warehouses-topbar">
        <div className="topbar-actions">
          <button
            className="topbar-icon"
            aria-label="Notifications"
          >
            <FiBell />
          </button>

          <button
            className="topbar-icon user-icon"
            aria-label="User profile"
          >
            <FiUser />
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="warehouses-header">
        <div>
          <h1>Warehouses</h1>
          <p>Manage and monitor all your warehouses</p>
        </div>

        <button
          className="add-warehouse-btn"
          onClick={() => navigate("/app/warehouses/create")}
        >
          <FiPlus />
          Add Warehouse
        </button>
      </div>

      {/* Statistics */}
      <StatsCards warehouses={warehouses} />

      {/* Search and Filters */}
      <div className="warehouses-filters">
        <div className="warehouse-search">
          <FiSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search warehouses..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="filter-select-wrapper location-filter">
          <FiMapPin className="filter-location-icon" />

          <select
            value={locationFilter}
            onChange={(e) => {
              setLocationFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All Locations">
              All Locations
            </option>

            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-select-wrapper status-filter">
          <span className="status-dot"></span>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All Status">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Warehouses Table */}
      <div className="warehouses-table-container">
        <table className="warehouses-table">
          <thead>
            <tr>
              <th>Warehouse ID</th>
              <th>Name</th>
              <th>Location</th>
              <th>Manager</th>
              <th>Capacity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan="7" className="no-warehouses">
                  Loading warehouses...
                </td>
              </tr>
            ) : displayedWarehouses.length > 0 ? (
              displayedWarehouses.map((warehouse) => {
                const capacity = Number(warehouse.capacity) || 0;

                const usedCapacity = Math.min(
                  capacity,
                  Math.max(
                    0,
                    Number(
                      warehouse.usedCapacity ??
                        (capacity -
                          (Number(warehouse.availableCapacity) || 0))
                    ) || 0
                  )
                );

                const capacityPercent =
                  capacity > 0
                    ? Math.round(
                        (usedCapacity / capacity) * 100
                      )
                    : 0;

                const status = String(
                  warehouse.status || ""
                ).toLowerCase();

                const normalizedStatus =
                  status === "under maintenance"
                    ? "maintenance"
                    : status;

                const statusClass =
                  normalizedStatus === "active"
                    ? "status-active"
                    : normalizedStatus === "maintenance"
                    ? "status-maintenance"
                    : "status-inactive";

                const statusLabel =
                  normalizedStatus === "maintenance"
                    ? "Under Maintenance"
                    : warehouse.status;

                return (
                  <tr key={warehouse.id}>
                    <td>
                      <div className="warehouse-id-cell">
                        <img
                          src={warehouseImage}
                          alt="Warehouse"
                          className="warehouse-image"
                        />

                        <span className="warehouse-id">
                          {warehouse.id}
                        </span>
                      </div>
                    </td>

                    <td className="warehouse-name">
                      {warehouse.name}
                    </td>

                    <td>{warehouse.location}</td>

                    <td>{warehouse.manager || "-"}</td>

                    <td>
                      <div className="capacity-cell">
                        <span className="capacity-percent">
                          {capacityPercent}%
                        </span>

                        <div className="capacity-progress">
                          <div
                            className="capacity-progress-fill"
                            style={{
                              width: `${capacityPercent}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`warehouse-status ${statusClass}`}
                      >
                        {statusLabel}
                      </span>
                    </td>

                    <td>
                      <div className="warehouse-actions">
                        <button
                          className="view-warehouse-btn"
                          title="View"
                          onClick={() =>
                            navigate(
                              `/app/warehouses/${warehouse.id}`
                            )
                          }
                        >
                          <FiEye />
                          <span>View</span>
                        </button>

                        <button
                          className="edit-warehouse-btn"
                          title="Edit"
                          onClick={() =>
                            navigate(
                              `/app/warehouses/edit/${warehouse.id}`
                            )
                          }
                        >
                          <FiEdit2 />
                          <span>Edit</span>
                        </button>

                        <button
                          className="delete-warehouse-icon"
                          title="Delete"
                          onClick={() =>
                            handleDelete(warehouse.id)
                          }
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="no-warehouses">
                  No warehouses found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="warehouse-pagination">

        <div className="pagination-info">
          <span>
            Page {currentPage} of {totalPages}
          </span>

          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </div>

        <div className="pagination-controls">

          <span className="pagination-results">
            Showing{" "}
            {totalWarehouses === 0
              ? 0
              : startIndex + 1}
            {" - "}
            {Math.min(
              startIndex + pageSize,
              totalWarehouses
            )}
            {" of "}
            {totalWarehouses} warehouses
          </span>

          {/* Previous Button */}
          <button
            className="pagination-button"
            disabled={currentPage <= 1 || isLoading}
            onClick={handlePrevious}
          >
            Previous
          </button>

          {/* Page Numbers */}
          {pageNumbers.map((page) => (
            <button
              key={page}
              className={`pagination-number ${
                currentPage === page ? "active" : ""
              }`}
              disabled={isLoading}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          {/* Next Button */}
          <button
            className="pagination-button"
            disabled={
              currentPage >= totalPages ||
              totalPages === 0 ||
              isLoading
            }
            onClick={handleNext}
          >
            Next
          </button>

        </div>
      </div>

    </div>
  );
}

export default WarehousesPage;
