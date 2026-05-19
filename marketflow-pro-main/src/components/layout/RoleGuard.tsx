import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth, UserRole } from "@/context/AuthContext";

interface RoleGuardProps {
  allowedRoles: UserRole[];
  redirectPath?: string;
  children: ReactNode;
}

export function RoleGuard({ allowedRoles, redirectPath, children }: RoleGuardProps) {
  const { userData, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  if (!userData || !allowedRoles.includes(userData.role)) {
    const fallback = redirectPath ?? (userData?.role === "admin" ? "/admin" : userData?.role === "vendor" || userData?.role === "vendor_pending" ? "/vendor" : "/");
    return <Navigate to={fallback} replace />;
  }

  return <>{children}</>;
}
