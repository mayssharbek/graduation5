
import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import "./index.css";

import { WarehousesProvider } from "./context/WarehousesContext";
import Root from "./Root";


import WarehousesPage from "./Pages/WarehousesPage";
import CreateWarehousePage from "./Pages/CreateWarehousePage";
import AddSectionPage from "./Pages/AddSectionPage";

import RegisterLayout from "./Pages/RegisterLayout/RegisterLayout";
import AccountSelection from "./Pages/AccountSelection/AccountSelection";
import IndividualSignup from "./Pages/individualSignup/individualSignup";
import IndividualLogin from "./Pages/IndividualLogin/IndividualLogin";
import CompanySignup from "./Pages/CompanySignup/CompanySignup";
import CompanyLogin from "./Pages/CompanyLogin/CompanyLogin";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Shipments from "./Pages/Shipments/Shipments";
import Inventory from "./Pages/Inventory/Inventory";
import Reports from "./Pages/Reports/Reports";
import { Settings } from "lucide-react";


function ProtectedRoute({ children }) {
  const isAuthenticated = Boolean(
    localStorage.getItem("token") ||
    localStorage.getItem("authToken") ||
    localStorage.getItem("user") ||
    localStorage.getItem("company") ||
    localStorage.getItem("companyAuth")
  );

  if (!isAuthenticated) {
    return <Navigate to="/register/company/login" replace />;
  }

  return children;
}


const router = createBrowserRouter([
  {
    path: "/",
    element: <AccountSelection />,
  },

  {
    path: "/register",
    element: <RegisterLayout />,
    children: [
      {
        index: true,
        element: <AccountSelection />,
      },

      {
        path: "individual",
        children: [
          {
            path: "signup",
            element: <IndividualSignup />,
          },
          {
            path: "login",
            element: <IndividualLogin />,
          },
        ],
      },
      {
        path: "company",
        children: [
          {
            path: "signup",
            element: <CompanySignup />,
          },
          {
            path: "login",
            element: <CompanyLogin />,
          },
        ],
      },
    ],
  },

  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <Root />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/app/warehouses" replace />,
      },
      {
        path: "warehouses",
        element: <WarehousesPage />,
      },
      {
        path: "warehouses/create",
        element: <CreateWarehousePage />,
      },
      {
        path: "warehouses/add-section",
        element: <AddSectionPage />,
      },

      // View Warehouse - Empty Page
      {
        path: "warehouses/:id",
        element: <div></div>,
      },

      // Edit Warehouse - Empty Page
      {
        path: "warehouses/edit/:id",
        element: <div></div>,
      },

      {
        path: "dashboard",
        element: <Dashboard/>,
      },
      {
        path: "shipments",
        element: <Shipments/>
      },
      {
        path: "inventory",
        element: <Inventory/>,
      },
      {
        path: "reports",
        element: <Reports/>,
      },
      {
        path: "settings",
        element: <Settings/>,
      },
    ],
  },

  // Not Found
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

// Render
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <WarehousesProvider>
      <RouterProvider router={router} />
    </WarehousesProvider>
  </React.StrictMode>
);
