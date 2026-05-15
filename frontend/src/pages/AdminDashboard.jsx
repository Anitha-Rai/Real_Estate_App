import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import "../styles/AdminDashboard.css";
import { getAxiosAuthConfig } from "../lib/auth";

function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/admin/dashboard", getAxiosAuthConfig())
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  if (!data) return <h2 className="loading">Loading...</h2>;

  return (
    <AdminLayout>
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>{data.totalUsers}</h2>
          <p>Total Users</p>
        </div>

        <div className="stat-card">
          <h2>{data.totalProperties}</h2>
          <p>Properties</p>
        </div>

        <div className="stat-card">
          <h2>{data.pendingProperties}</h2>
          <p>Pending Approval</p>
        </div>

        <div className="stat-card">
          <h2>₹ {data.totalRevenue}</h2>
          <p>Total Revenue</p>
        </div>

        <div className="stat-card">
          <h2>{data.totalReports}</h2>
          <p>Reports</p>
        </div>

        <div className="stat-card">
          <h2>{data.totalTransactions}</h2>
          <p>Transactions</p>
        </div>

      </div>
    </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
