import { Routes, Route, Navigate } from "react-router-dom";

import DBHome from "../dbpages/DashboardHome";
import Assessments from "../dbpages/Assessments";
import Profile from "../dbpages/Profile";

function DashboardRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<DBHome />} />
      <Route path="/dashboard/assessments" element={<Assessments />} />
      <Route path="/dashboard/profile" element={<Profile />} />
    </Routes>
  );
}

export default DashboardRoutes;