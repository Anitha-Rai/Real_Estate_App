import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/PropertyList.css";
import {
  addFavoriteForUser,
  addShortlistForUser,
  getSavedPropertyIds,
} from "../lib/userPropertyActions";

function PropertyList() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("newest");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [shortlistIds, setShortlistIds] = useState(new Set());
  const [busyActions, setBusyActions] = useState({});
  const userId = Number(localStorage.getItem("userId"));

  useEffect(() => {
    fetch("http://localhost:8080/properties")
      .then((res) => res.json())
      .then((data) => setProperties(data))
      .catch(() => setProperties([]));
  }, []);

  useEffect(() => {
    let ignore = false;

    if (!userId) return undefined;

    getSavedPropertyIds(userId)
      .then((savedItems) => {
        if (ignore) return;

        setFavoriteIds(savedItems.favoriteIds);
        setShortlistIds(savedItems.shortlistIds);
      })
      .catch(() => {
        if (ignore) return;

        setFavoriteIds(new Set());
        setShortlistIds(new Set());
      });

    return () => {
      ignore = true;
    };
  }, [userId]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!event.target.closest(".card-actions-menu")) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  const propertyTypes = [
    ...new Set(properties.map((p) => p.type).filter(Boolean)),
  ];

  const filtered = properties
    .filter((p) => {
      const matchesLocation = (p.location || "")
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesPrice =
        maxPrice === "all" || Number(p.price) <= Number(maxPrice);
      const matchesType =
        type === "all" || (p.type || "").toLowerCase() === type.toLowerCase();

      return matchesLocation && matchesPrice && matchesType;
    })
    .sort((a, b) => {
      if (sort === "price-low") return Number(a.price) - Number(b.price);
      if (sort === "price-high") return Number(b.price) - Number(a.price);
      if (sort === "title") return (a.title || "").localeCompare(b.title || "");
      return Number(b.id) - Number(a.id);
    });

  const formatPrice = (price) => Number(price).toLocaleString("en-IN");

  const setActionBusy = (key, value) => {
    setBusyActions((current) => {
      const next = { ...current };

      if (value) {
        next[key] = true;
      } else {
        delete next[key];
      }

      return next;
    });
  };

  const handleAddFavorite = async (property) => {
    const propertyId = property?.id;

    if (!userId) {
      alert("Please login before adding favorites.");
      return;
    }

    if (!propertyId || favoriteIds.has(propertyId)) {
      return;
    }

    const actionKey = `favorite-${propertyId}`;

    setActionBusy(actionKey, true);

    try {
      await addFavoriteForUser(userId, property);
      setFavoriteIds((current) => new Set(current).add(propertyId));
      setOpenMenuId(null);
      alert("Property added to favorites.");
    } finally {
      setActionBusy(actionKey, false);
    }
  };

  const handleAddShortlist = async (property) => {
    const propertyId = property?.id;

    if (!userId) {
      alert("Please login before adding to shortlist.");
      return;
    }

    if (!propertyId || shortlistIds.has(propertyId)) {
      return;
    }

    const actionKey = `shortlist-${propertyId}`;

    setActionBusy(actionKey, true);

    try {
      await addShortlistForUser(userId, property);
      setShortlistIds((current) => new Set(current).add(propertyId));
      setOpenMenuId(null);
      alert("Property added to shortlist.");
    } catch {
      alert("Could not add this property to shortlist.");
    } finally {
      setActionBusy(actionKey, false);
    }
  };

  return (
    <div className="property-page">
      <h1 className="property-title">Properties</h1>

      <div className="filters">
        <label className="filter-field search-field">
          <span className="filter-icon search-icon" aria-hidden="true"></span>
          <input
            type="text"
            placeholder="Search Location"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <label className="filter-field select-field">
          <span className="filter-icon price-icon" aria-hidden="true">
            Rs
          </span>
          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            aria-label="Max price"
          >
            <option value="all">Max Price</option>
            <option value="2500000">Up to 25,00,000</option>
            <option value="5000000">Up to 50,00,000</option>
            <option value="10000000">Up to 1,00,00,000</option>
          </select>
        </label>

        <label className="filter-field select-field">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            aria-label="Property type"
          >
            <option value="all">All Types</option>
            {propertyTypes.map((propertyType) => (
              <option value={propertyType} key={propertyType}>
                {propertyType}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field select-field">
          <span className="filter-icon sort-icon" aria-hidden="true"></span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort properties"
          >
            <option value="newest">Sort</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="title">Title</option>
          </select>
        </label>

        <div className="list-actions">
          <Link to="/" className="secondary-link home-link">
            Home
          </Link>

          <Link to="/dashboard" className="secondary-link">
            Dashboard
          </Link>
        </div>
      </div>

      <br></br>

      <div className="property-shell">
        <div className="property-grid">
          {filtered.map((p) => (
            <div className="property-card list-property-card" key={p.id}>
              <div className="image-wrap">
                <img src={p.imageUrl} alt={p.title} />
                <span className="badge">PREMIUM</span>
              </div>

              <div className="card-content">
                <div className="price-row">
                  <h3 className="price">
                    <span className="rupee" aria-hidden="true">
                      &#8377;
                    </span>
                    {formatPrice(p.price)}
                  </h3>
                </div>

                <h2>{p.title}</h2>

                <p className="location">
                  <span className="pin-icon" aria-hidden="true"></span>
                  {p.location}
                </p>

                <div className="card-meta-row">
                  <span className="property-type">{p.type}</span>

                  <div className="card-actions-menu">
                    <button
                      type="button"
                      className="card-actions-toggle"
                      aria-label={`Open actions for ${p.title}`}
                      aria-expanded={openMenuId === p.id}
                      onClick={() =>
                        setOpenMenuId((current) =>
                          current === p.id ? null : p.id,
                        )
                      }
                    >
                      <span className="card-actions-dots" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                      </span>
                    </button>

                    {openMenuId === p.id && (
                      <div className="card-actions-panel">
                        <Link
                          to={`/property/${p.id}`}
                          className="view-btn"
                          onClick={() => setOpenMenuId(null)}
                        >
                          View
                        </Link>

                        <button
                          type="button"
                          className="favorite-btn"
                          onClick={() => handleAddFavorite(p)}
                          disabled={
                            favoriteIds.has(p.id) ||
                            busyActions[`favorite-${p.id}`]
                          }
                        >
                          {favoriteIds.has(p.id)
                            ? "Favorited"
                            : busyActions[`favorite-${p.id}`]
                              ? "Saving..."
                              : "Favorite"}
                        </button>

                        <button
                          type="button"
                          className="shortlist-btn"
                          onClick={() => handleAddShortlist(p)}
                          disabled={
                            shortlistIds.has(p.id) ||
                            busyActions[`shortlist-${p.id}`]
                          }
                        >
                          {shortlistIds.has(p.id)
                            ? "Shortlisted"
                            : busyActions[`shortlist-${p.id}`]
                              ? "Saving..."
                              : "Shortlist"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="empty-state">No properties match your filters.</p>
        )}
      </div>
    </div>
  );
}

export default PropertyList;
