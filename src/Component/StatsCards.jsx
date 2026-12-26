
import {
  FiHome,
  FiCheckCircle,
  FiDatabase,
  FiPackage,
} from "react-icons/fi";

function StatsCards({ warehouses = [] }) {

  // Total Warehouses
  const totalWarehouses = warehouses.length;

  // Active Warehouses
  const activeWarehouses = warehouses.filter(
    (warehouse) =>
      String(warehouse.status || "").toLowerCase() === "active"
  ).length;

  // Total Capacity
  const totalCapacity = warehouses.reduce(
    (total, warehouse) => {
      return total + (
        Number(warehouse.capacity ?? warehouse.totalArea) || 0
      );
    },
    0
  );

  // Available Capacity
  const availableCapacity = warehouses.reduce(
    (total, warehouse) => {
      const capacity =
        Number(warehouse.capacity ?? warehouse.totalArea) || 0;

      const used =
        Number(warehouse.usedCapacity) || 0;

      const available =
        warehouse.availableCapacity !== undefined &&
        warehouse.availableCapacity !== null
          ? Number(warehouse.availableCapacity)
          : capacity - used;

      return total + Math.max(0, available || 0);
    },
    0
  );

  // English Number Formatting
  const formatNumber = (number) => {
    return Number(number).toLocaleString("en-US");
  };

  const cards = [
    {
      title: "Total Warehouses",
      value: formatNumber(totalWarehouses),
      icon: FiHome,
      color: "stat-purple",
    },
    {
      title: "Active Warehouses",
      value: formatNumber(activeWarehouses),
      icon: FiCheckCircle,
      color: "stat-yellow",
    },
    {
      title: "Total Capacity",
      value: `${formatNumber(totalCapacity)} m³`,
      icon: FiDatabase,
      color: "stat-pink",
    },
    {
      title: "Available Capacity",
      value: `${formatNumber(availableCapacity)} m³`,
      icon: FiPackage,
      color: "stat-green",
    },
  ];

  return (
    <div className="warehouses-stats-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            className={`warehouse-stat-card ${card.color}`}
            key={card.title}
          >
            <div className="stat-card-icon">
              <Icon size={25} strokeWidth={2.2} />
            </div>

            <div className="stat-card-info">
              <div className="stat-card-value">
                {card.value}
              </div>

              <div className="stat-card-label">
                {card.title}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
