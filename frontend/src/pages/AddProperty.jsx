import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/PropertyList.css";
import { getAuthHeaders } from "../lib/auth";

function AddProperty() {
  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
    type: "",
  });

  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.location || !form.price || !form.type) {
      alert("All fields are required");
      return;
    }

    if (isNaN(form.price) || form.price <= 0) {
      alert("Enter valid price");
      return;
    }

    if (!image) {
      alert("Please choose image");
      return;
    }

    const data = new FormData();

    data.append("title", form.title);
    data.append("location", form.location);
    data.append("price", Number(form.price));
    data.append("description", form.description);
    data.append("type", form.type);
    data.append("image", image);

    setLoading(true);

    fetch("http://localhost:8080/properties/upload", {
      method: "POST",
      headers: getAuthHeaders(),
      body: data,
    })
      .then((res) => res.json())
      .then(() => {
        alert("Property Added Successfully");
        navigate("/admin/properties");
      })
      .catch(() => alert("Upload Failed"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="property-page form-page">
      <h1 className="property-title">Add Property</h1>

      <div className="detail-shell form-shell">
        <div className="form-heading">
          <span className="badge badge-inline">PREMIUM</span>
          <h2>Premium Listing</h2>
          <p>Showcase your luxury property with polished details.</p>
        </div>

        <form onSubmit={handleSubmit} className="property-form">
          <div className="form-grid">
            <label className="form-field">
              <span>Property Title</span>
              <input
                name="title"
                value={form.title}
                placeholder="BH1"
                onChange={handleChange}
              />
            </label>

            <label className="form-field">
              <span>Location</span>
              <input
                name="location"
                value={form.location}
                placeholder="Hyderabad"
                onChange={handleChange}
              />
            </label>

            <label className="form-field">
              <span>Type</span>
              <select name="type" value={form.type} onChange={handleChange}>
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
                value={form.price}
                placeholder="8500000"
                onChange={handleChange}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Description</span>
            <textarea
              name="description"
              rows="5"
              value={form.description}
              placeholder="Describe the property highlights"
              onChange={handleChange}
            />
          </label>

          <label className="upload-field">
            <span>Upload Property Image</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
            <strong>{image ? image.name : "Choose image"}</strong>
          </label>

          <div className="form-actions">
            <Link to="/admin/properties" className="secondary-link">
              Back
            </Link>
            <button type="submit" disabled={loading} className="add-btn">
              {loading ? "Uploading..." : "+ Add Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProperty;
