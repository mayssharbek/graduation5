
export const getWarehouses = async ({
  warehouses = [],
  page = 1,
  perPage = 10,
  search = "",
  location = "All Locations",
  status = "All Status",
}) => {
  const filteredWarehouses = warehouses.filter((warehouse) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      String(warehouse.id || "").toLowerCase().includes(searchValue) ||
      String(warehouse.name || "").toLowerCase().includes(searchValue) ||
      String(warehouse.manager || "").toLowerCase().includes(searchValue) ||
      String(warehouse.location || "").toLowerCase().includes(searchValue);

    const matchesLocation =
      location === "All Locations" ||
      warehouse.location === location;

    const warehouseStatus = String(
      warehouse.status || ""
    ).toLowerCase();

    const normalizedStatus =
      warehouseStatus === "under maintenance"
        ? "maintenance"
        : warehouseStatus;

    const matchesStatus =
      status === "All Status" ||
      normalizedStatus === status.toLowerCase();

    return matchesSearch && matchesLocation && matchesStatus;
  });

  const total = filteredWarehouses.length;
  const lastPage = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, page), lastPage);

  const startIndex = (currentPage - 1) * perPage;

  const data = filteredWarehouses.slice(
    startIndex,
    startIndex + perPage
  );

  return {
    data,
    current_page: currentPage,
    last_page: lastPage,
    per_page: perPage,
    total,
  };
};
