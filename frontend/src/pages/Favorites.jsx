import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Favorites.css";
import {
  getLocalFavoriteItems,
  removeLocalFavorite,
  setLocalFavoriteItems,
} from "../lib/savedPropertyStorage";

function Favorites() {
  const userId = Number(localStorage.getItem("userId"));
  const [items, setItems] = useState(() => getLocalFavoriteItems(userId));

  useEffect(() => {
    if (!userId) return;

    const localItems = getLocalFavoriteItems(userId);

    axios
      .get(`http://localhost:8080/favorites/user/${userId}`)
      .then((res) => {
        const remoteItems = Array.isArray(res.data) ? res.data : [];

        setItems(remoteItems);
        setLocalFavoriteItems(userId, remoteItems);
      })
      .catch(() => setItems(localItems));
  }, [userId]);

  const removeFavorite = (propertyId) => {
    const next = removeLocalFavorite(userId, propertyId);
    setItems(next);

    axios.delete(
      `http://localhost:8080/favorites/remove?userId=${userId}&propertyId=${propertyId}`
    )
    .then(() => {
      const localItems = getLocalFavoriteItems(userId);

      axios
        .get(`http://localhost:8080/favorites/user/${userId}`)
        .then((res) => {
          const remoteItems = Array.isArray(res.data) ? res.data : [];

          setItems(remoteItems);
          setLocalFavoriteItems(userId, remoteItems);
        })
        .catch(() => setItems(localItems));
    })
    .catch(() => setItems(next));
  };

  return (
    <div className="favorites-page">

      <h1>My Favorites</h1>

      <div className="favorites-grid">

        {items.length === 0 ? (
          <p className="empty-msg">
            No favorites yet
          </p>
        ) : (
          items.map((fav) => (
            <div
              className="fav-card"
              key={fav.id}
            >
              <img
                src={fav.property?.imageUrl}
                alt={fav.property?.title}
              />

              <h2>{fav.property?.title}</h2>

              <p>{fav.property?.location}</p>

              <p>₹ {fav.property?.price}</p>

              <button
                onClick={() =>
                  removeFavorite(
                    fav.property?.id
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

export default Favorites;
