import { NavLink } from "react-router-dom";
import "./AdminLayout.css";

function AdminLayout({ children }) {
  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <h2 className="admin-logo">SalesSavvy</h2>

        <p className="admin-menu-title">ADMIN MENU</p>

        <nav>
          <NavLink to="/admin-dashboard">Dashboard</NavLink>
          <NavLink to="/admin-products">Products</NavLink>
          <NavLink to="/admin-categories">Categories</NavLink>
          <NavLink to="/admin-orders">Orders</NavLink>
          <NavLink to="/admin-users">Users</NavLink>
        </nav>

        <button className="admin-logout">Logout</button>
      </aside>

      <main className="admin-main">
        {children}
      </main>

    </div>
  );
}

export default AdminLayout;