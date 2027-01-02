import "../css/Dashboard.css";
import Sidebar from "../components/Sidebar";
import DashboardRoutes from "../components/DashboardRoutes.jsx";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="dashboard-main">
        <DashboardRoutes />
      </main>
    </div>
  );
}

export default Dashboard;