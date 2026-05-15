import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/TokenHistory.css";
import { getAxiosAuthConfig } from "../lib/auth";

const API_BASE_URL = "http://localhost:8080";

function TokenHistory() {
  const userId = localStorage.getItem("userId");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      setError("Please login to view your token history.");
      return;
    }

    const loadHistory = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/payment/history/${userId}`,
          getAxiosAuthConfig()
        );

        const allItems = Array.isArray(response.data) ? response.data : [];
        const tokenItems = allItems.filter((item) => item.type === "DEPOSIT");

        setItems(tokenItems);
        setError("");
      } catch (loadError) {
        console.error(loadError);
        setItems([]);
        setError(
          loadError.response?.data?.message ||
          loadError.response?.data ||
          "Could not load token payment history."
        );
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, [userId]);

  const formatAmount = (value) => {
    const amount = Number(value);
    return Number.isFinite(amount)
      ? amount.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })
      : "INR 0";
  };

  const formatDate = (value) => {
    if (!value) {
      return "Pending";
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? "Pending"
      : date.toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
  };

  return (
    <div className="token-history-page">
      <div className="token-history-shell">
        <div className="token-history-header">
          <span>PAYMENT HISTORY</span>
          <h1>Booking Token History</h1>
          <p>Review your booking token payments, statuses, and property details in one place.</p>
        </div>

        {loading && <p className="token-history-empty">Loading token history...</p>}
        {!loading && error && <p className="token-history-empty">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="token-history-empty">No token payments found yet.</p>
        )}

        {!loading && !error && items.length > 0 && (
          <div className="token-history-list">
            {items.map((item) => (
              <article className="token-history-card" key={item.id}>
                <div className="token-history-top">
                  <div>
                    <h2>{item.property?.title || "Property"}</h2>
                    <p>{item.property?.location || "Location unavailable"}</p>
                  </div>
                  <span className={`token-status token-status-${(item.status || "").toLowerCase()}`}>
                    {item.status || "UNKNOWN"}
                  </span>
                </div>

                <div className="token-history-grid">
                  <div>
                    <small>Amount</small>
                    <strong>{formatAmount(item.amount)}</strong>
                  </div>
                  <div>
                    <small>Type</small>
                    <strong>{item.type || "DEPOSIT"}</strong>
                  </div>
                  <div>
                    <small>Order ID</small>
                    <strong>{item.payerId || "Not available"}</strong>
                  </div>
                  <div>
                    <small>Paid On</small>
                    <strong>{formatDate(item.updatedAt || item.createdAt)}</strong>
                  </div>
                </div>

                {item.failureReason && (
                  <p className="token-failure">Failure: {item.failureReason}</p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TokenHistory;
