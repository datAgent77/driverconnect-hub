import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import DriverDashboard from "@/components/DriverDashboard";
import EmployerDashboard from "@/components/EmployerDashboard";

const DashboardPage = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  return user.role === "driver" ? <DriverDashboard /> : <EmployerDashboard />;
};

export default DashboardPage;
