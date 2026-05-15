import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Shortlist.css";
import {
  getLocalShortlistItems,
  removeLocalShortlist,
  setLocalShortlistItems,
} from "../lib/savedPropertyStorage";

function Shortlist() {
  const [items, setItems] = useState([]);

  const userId = localStorage.getItem("userId");

  const loadShortlist = () => {
    const localItems = getLocalShortlistItems(userId);

    setItems(localItems);

    axios
      .get(`http://localhost:8080/cart/user/${userId}?page=0&size=20`)
      .then((res) => {
        const remoteItems = Array.isArray(res.data?.content) ? res.data.content : [];

        setItems(remoteItems);
        setLocalShortlistItems(userId, remoteItems);
      })
      .catch(() => setItems(localItems));
  };

  useEffect(() => {
    loadShortlist();
  }, []);

  const removeItem = (propertyId) => {
    const next = removeLocalShortlist(userId, propertyId);
    setItems(next);

    axios.delete(
      `http://localhost:8080/cart/remove?userId=${userId}&propertyId=${propertyId}`
    )
    .then(() => loadShortlist())
    .catch(() => setItems(next));
  };

  return (
    <div className="shortlist-page">

      <h1>My Shortlist</h1>

      <div className="shortlist-grid">

        {items.length === 0 ? (
          <p className="empty-msg">
            No shortlisted properties
          </p>
        ) : (
          items.map((item) => (
            <div
              className="short-card"
              key={item.id}
            >
              <img
                src={item.property?.imageUrl}
                alt={item.property?.title}
              />

              <h2>{item.property?.title}</h2>

              <p>{item.property?.location}</p>

              <p>₹ {item.property?.price}</p>

              <button
                onClick={() =>
                  removeItem(
                    item.property?.id
                  )
                }
              >
                Remove
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Shortlist;
