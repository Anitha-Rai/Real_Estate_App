import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "../styles/PropertyList.css";
import { getAuthHeaders } from "../lib/auth";

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
    type: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:8080/properties/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data) setForm(data);
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    fetch(`http://localhost:8080/properties/${id}`, {
      method: "PUT",
      headers: getAuthHeaders({
        "Content-Type": "application/json",
      }),
      body: JSON.stringify({
        ...form,
        id,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Update Failed");
        return res.json();
      })
      .then(() => {
        alert("Property Updated");
        navigate("/admin/properties");
      })
      .catch(() => {
        alert("Update Failed");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="property-page form-page">
      <h1 className="property-title">Edit Property</h1>

      <div className="detail-shell form-shell">
        <div className="form-heading">
          <span className="badge badge-inline">PREMIUM</span>
          <h2>Update Listing</h2>
          <p>Refine the property details while keeping the listing polished.</p>
        </div>

        <form onSubmit={handleSubmit} className="property-form">
          <div className="form-grid">
            <label className="form-field">
              <span>Property Title</span>
              <input
                name="title"
                value={form.title || ""}
                onChange={handleChange}
                placeholder="Property Title"
              />
            </label>

            <label className="form-field">
              <span>Location</span>
              <input
                name="location"
                value={form.location || ""}
                onChange={handleChange}
                placeholder="Location"
              />
            </label>

            <label className="form-field">
              <span>Type</span>
              <select name="type" value={form.type || ""} onChange={handleChange}>
                <option value="">Select Type</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="House">House</option>
              </select>
            </label>

            <label className="form-field">
              <span>Price</span>
              <input
                name="price"
                value={form.price || ""}
                onChange={handleChange}
                placeholder="Price"
              />
            </label>
          </div>

          <label className="form-field">
            <span>Description</span>
            <textarea
              name="description"
              rows="5"
              value={form.description || ""}
              onChange={handleChange}
              placeholder="Description"
            />
          </label>

          <div className="form-actions">
            <Link to="/admin/properties" className="secondary-link">
              Back
            </Link>
            <button type="submit" disabled={loading} className="add-btn">
              {loading ? "Updating..." : "Update Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProperty;
