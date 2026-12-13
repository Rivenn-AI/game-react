import { Box, Container } from "@mui/material";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import AdminProducts from "./AdminProducts";
import ProductForm from "./ProductForm";
import AdminOrders from "./AdminOrders";
import AdminUsers from "./AdminUsers";
import { useGlobals } from "../../hooks/useGlobals";
import { MemberType } from "../../../lib/enums/member.enum";
import "../../../css/admin.css";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "admin-link active" : "admin-link";

// This check only hides the page. The real protection is on the backend
export default function AdminPage() {
  const { authMember } = useGlobals();
  if (authMember?.memberType !== MemberType.ADMIN) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="admin-page">
      <Container className="admin-container">
        <nav className="admin-nav">
          <Box className="page-eyebrow">Admin</Box>
          <NavLink to="/admin" end className={linkClass}>
            Overview
          </NavLink>
          <NavLink to="/admin/products" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/admin/orders" className={linkClass}>
            Orders
          </NavLink>
          <NavLink to="/admin/users" className={linkClass}>
            Users
          </NavLink>
        </nav>

        <main className="admin-content">
          <Routes>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/new" element={<ProductForm key="new" />} />
            <Route path="products/:productId" element={<ProductForm key="edit" />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </Container>
    </div>
  );
}
