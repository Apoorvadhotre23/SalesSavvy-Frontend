import AdminLayout from "../AdminLayout/AdminLayout.jsx";
import "./AdminDashboard.css";

function AdminDashboard() {
  return (
    <AdminLayout>

      <header className="admin-header">
        <h1>Admin Dashboard</h1>

        <div className="admin-profile">
          <span>Administrator</span>
        </div>
      </header>

      {/* Dashboard Cards */}
      <section className="admin-stats">

        <div className="stat-card products-card">
          <h3>Total Products</h3>
          <p>—</p>
        </div>

        <div className="stat-card orders-card">
          <h3>Total Orders</h3>
          <p>—</p>
        </div>

        <div className="stat-card users-card">
          <h3>Total Users</h3>
          <p>—</p>
        </div>

        <div className="stat-card sales-card">
          <h3>Total Sales</h3>
          <p>—</p>
        </div>

      </section>

      {/* Dashboard Content */}
      <section className="admin-content">

        <div className="admin-panel">
          <h2>Sales Overview</h2>
          <p>Sales statistics will appear here.</p>
        </div>

        <div className="admin-panel">
          <h2>Recent Orders</h2>
          <p>Recent order details will appear here.</p>
        </div>

      </section>

    </AdminLayout>
  );
}

export default AdminDashboard;