import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../styles/UserDashboard.css";
import { clearAuthSession, getAxiosAuthConfig } from "../lib/auth";

const actions = [
  {
    title: "Browse Properties",
    text: "Explore available luxury listings and open full property details.",
    to: "/properties",
  },
  {
    title: "Favorites",
    text: "Open the properties you saved to compare and revisit later.",
    to: "/favorites",
  },
  {
    title: "Shortlist",
    text: "Access the homes you shortlisted while deciding on your best option.",
    to: "/shortlist",
  },
  {
    title: "Messages",
    text: "Continue conversations about properties and bookings.",
    to: "/messages",
  },
  {
    title: "Notifications",
    text: "Check alerts about payments, reports, and listing updates.",
    to: "/notifications",
  },
  {
    title: "Token History",
    text: "Review your booking token payments and payment status history.",
    to: "/token-history",
  },
];

const API_BASE_URL = "http://localhost:8080";

function UserDashboard() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name") || "User";
  const userId = localStorage.getItem("userId");
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    if (!userId) {
      setUnreadNotifications(0);
      return;
    }

    let active = true;

    const loadUnreadNotifications = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/notifications/unread/${userId}`,
          getAxiosAuthConfig(),
        );

        if (active) {
          setUnreadNotifications(
            Array.isArray(response.data) ? response.data.length : 0,
          );
        }
      } catch (error) {
        console.error("Could not load unread notifications", error);

        if (active) {
          setUnreadNotifications(0);
        }
      }
    };

    loadUnreadNotifications();

    return () => {
      active = false;
    };
  }, [userId]);

  const logout = () => {
    clearAuthSession();
    navigate("/");
  };

  return (
    <div className="user-dashboard">
      <header className="user-dashboard-header">
        <div>
          <p>WELCOME BACK</p>
          <h1>{name}</h1>
        </div>

        <button type="button" onClick={logout}>
          Logout
        </button>
      </header>

      <section className="user-dashboard-hero">
        <span>USER DASHBOARD</span>

        <h2>Your Property Workspace</h2>

        <p>
          Browse, save, message, review, and manage your booking activity from
          one focused dashboard.
        </p>
      </section>

      <section className="user-action-grid">
        {actions.map((action) => (
          <Link to={action.to} className="user-action-card" key={action.title}>
            <div className="user-action-card-top">
              <h3>{action.title}</h3>

              {action.title === "Notifications" && (
                <span className="user-card-badge">{unreadNotifications}</span>
              )}
            </div>

            <p>{action.text}</p>

            <span className="user-card-cta">Open</span>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default UserDashboard;
