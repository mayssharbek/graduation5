import "./Sidebar.css";
import { NavLink } from "react-router-dom";

import {
  Warehouse,
  House,
  Truck,
  Box,
  FileText,
  Settings,
} from "lucide-react";

function Sidebar() {
const menuItems = [
  {
    name: "Dashboard",
    path: "dashboard",
    icon: House,
  },
  {
    name: "Warehouses",
    path: "warehouses",
    icon: Warehouse,
  },
  {
    name: "Shipments",
    path: "shipments",
    icon: Truck,
  },
  {
  name: "Inventory",
  path: "inventory",
  icon: Box,
},
  {
    name: "Reports",
    path: "reports",
    icon: FileText,
  },
  {
    name: "Settings",
    path: "settings",
    icon: Settings,
  },
];

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-brand">
        <Warehouse size={27} strokeWidth={2.2} />
        <span>
          Logistics
          <br />
          Management
        </span>
      </div>

      {/* Navigation */}
      <ul className="sidebar-nav">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-item ${isActive ? "active" : ""}`
                }
              >
                <Icon size={20} strokeWidth={2.2} />
                <span>{item.name}</span>
              </NavLink>
            </li>
          );
        })}

      </ul>

    </aside>
  );
}

export default Sidebar;
