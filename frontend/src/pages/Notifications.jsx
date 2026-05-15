import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Notifications.css";

function Notifications() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      return;
    }

    axios
      .get(`http://localhost:8080/notifications/${userId}`)
      .then((res) => {
        setItems(Array.isArray(res.data) ? res.data : []);
        setError("");
      })
      .catch((err) => {
        console.log(err);
        setItems([]);
        setError(
          err.response?.data?.message ||
          "Could not load notifications."
        );
      });
  }, [userId]);

  const markRead = (id) => {
    axios
      .put(`http://localhost:8080/notifications/read/${id}`)
      .then(() => {
        if (!userId) return;

        axios
          .get(`http://localhost:8080/notifications/${userId}`)
          .then((res) => {
            setItems(Array.isArray(res.data) ? res.data : []);
            setError("");
          })
          .catch((err) => {
            console.log(err);
            setItems([]);
            setError(
              err.response?.data?.message ||
              "Could not load notifications."
            );
          });
      });
  };

  return (
    <div className="notify-user-page">
      <h1>Notifications</h1>

      <div className="notify-list">
        {!userId ? (
          <p className="empty-msg">
            Please login to view notifications.
          </p>
        ) : items.length === 0 ? (
          <p className="empty-msg">
            {error || "No notifications"}
          </p>
        ) : (
          items.map((n) => (
            <div
              key={n.id}
              className={`notify-item ${n.read ? "read" : "unread"}`}
            >
              <h2>{n.title}</h2>
              <p>{n.message}</p>
              <span>{n.type}</span>

              {!n.read && (
                <button onClick={() => markRead(n.id)}>
                  Mark Read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notifications;
