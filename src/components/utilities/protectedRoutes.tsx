import type { ReactNode } from "react";
import { Navigate } from "react-router";

function Protected({ children }: { children: ReactNode }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/signin" replace />;
  }
  return children;
}
export default Protected;
