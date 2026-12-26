
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const WarehousesContext = createContext(null);

const STORAGE_KEY = "logistics_warehouses";
const STORAGE_VERSION_KEY = "logistics_warehouses_version";
const STORAGE_VERSION = "2";

const defaultWarehouses = [
  {
    id: "WH001",
    name: "Main Warehouse",
    location: "Damascus",
    manager: "Ahmad",
    capacity: 5000,
    usedCapacity: 1500,
    availableCapacity: 3500,
    status: "Active",
  },
  {
    id: "WH002",
    name: "North Warehouse",
    location: "Aleppo",
    manager: "Abeer",
    capacity: 4000,
    usedCapacity: 1300,
    availableCapacity: 2700,
    status: "Active",
  },
  {
    id: "WH003",
    name: "South Warehouse",
    location: "Daraa",
    manager: "Ali",
    capacity: 3000,
    usedCapacity: 1000,
    availableCapacity: 2000,
    status: "Inactive",
  },
];

// Keep capacity values consistent
const normalizeWarehouse = (warehouse) => {
  const capacity = Math.max(
    0,
    Number(warehouse.capacity) || 0
  );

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

  return {
    ...warehouse,
    capacity,
    usedCapacity,
    availableCapacity: Math.max(
      0,
      capacity - usedCapacity
    ),
  };
};

export function WarehousesProvider({ children }) {
  const [warehouses, setWarehouses] = useState(() => {
    try {
      const savedVersion = localStorage.getItem(
        STORAGE_VERSION_KEY
      );

      // Reset old test data once
      if (savedVersion !== STORAGE_VERSION) {
        localStorage.setItem(
          STORAGE_VERSION_KEY,
          STORAGE_VERSION
        );

        return defaultWarehouses.map(normalizeWarehouse);
      }

      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed.map(normalizeWarehouse);
        }
      }
    } catch (error) {
      console.error("Could not load warehouses:", error);
    }

    return defaultWarehouses.map(normalizeWarehouse);
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(warehouses)
    );
  }, [warehouses]);

  const addWarehouse = (newWarehouse) => {
    const normalized = normalizeWarehouse(newWarehouse);

    setWarehouses((prev) => [
      ...prev,
      normalized,
    ]);
  };

  const updateWarehouse = (id, updatedData) => {
    setWarehouses((prev) =>
      prev.map((warehouse) =>
        warehouse.id === id
          ? normalizeWarehouse({
              ...warehouse,
              ...updatedData,
            })
          : warehouse
      )
    );
  };

  const deleteWarehouse = (id) => {
    setWarehouses((prev) =>
      prev.filter((warehouse) => warehouse.id !== id)
    );
  };

  return (
    <WarehousesContext.Provider
      value={{
        warehouses,
        addWarehouse,
        updateWarehouse,
        deleteWarehouse,
      }}
    >
      {children}
    </WarehousesContext.Provider>
  );
}

export function useWarehouses() {
  const context = useContext(WarehousesContext);

  if (!context) {
    throw new Error(
      "useWarehouses must be used inside WarehousesProvider"
    );
  }

  return context;
}
