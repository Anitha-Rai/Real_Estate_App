import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminLayout.css";
import { clearAuthSession, getAxiosAuthConfig } from "../lib/auth";

const API_BASE_URL = "http://localhost:8080";

function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [badges, setBadges] = useState({ users: 0, messages: 0, reports: 0 });

  useEffect(() => {
    let active = true;

    const loadIndicators = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/admin/indicators`,
          getAxiosAuthConfig()
        );

        if (!active) {
          return;
        }

        const totalNormalUsers = Number(response.data?.totalNormalUsers ?? 0);
        const unreadUserMessages = Number(response.data?.unreadUserMessages ?? 0);
        const pendingReports = Number(response.data?.pendingReports ?? 0);

        setBadges({
          users: totalNormalUsers,
          messages: unreadUserMessages,
          reports: pendingReports,
        });
      } catch (error) {
        if (active) {
          console.error("Could not load admin indicators", error);
        }
      }
    };

    loadIndicators();
    const intervalId = window.setInterval(loadIndicators, 15000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [location.pathname]);

  const logout = () => {
    clearAuthSession();
    navigate("/login");
  };

  const renderNavLink = (to, label, badgeCount = null) => (
    <Link to={to} className={location.pathname === to ? "active" : ""}>
      <span>{label}</span>
      {badgeCount !== null && <span className="admin-nav-badge">{badgeCount}</span>}
    </Link>
  );

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">

        <h2>Admin Panel</h2>

        {renderNavLink("/admin/dashboard", "Dashboard")}
        {renderNavLink("/admin/properties", "Properties")}
        {renderNavLink("/admin/users", "Users", badges.users)}
        {renderNavLink("/admin/reports", "Reports", badges.reports)}
        {renderNavLink("/admin/payments", "Payments")}
        {renderNavLink("/admin/notifications", "Notifications")}
        {renderNavLink("/admin/messages", "Messages", badges.messages)}

        <button onClick={logout}>
          Logout
        </button>

      </aside>

      <main className="admin-content">
        {children}
      </main>

    </div>
  );
}

export default AdminLayout;
