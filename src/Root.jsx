import { Outlet } from "react-router-dom";
import Sidebar from "./Component/Sidebar";

function Root() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Root;