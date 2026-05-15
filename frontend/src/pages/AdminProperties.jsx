import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import "../styles/AdminProperties.css";
import { getAxiosAuthConfig } from "../lib/auth";

function AdminProperties() {
  const [items, setItems] = useState([]);

  const loadData = () => {
    axios.get("http://localhost:8080/admin/properties", getAxiosAuthConfig())
      .then((res) => setItems(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateStatus = (id, status) => {
    axios.put(
      `http://localhost:8080/admin/property/${id}/status?status=${status}`,
      null,
      getAxiosAuthConfig()
    ).then(() => loadData());
  };

  const deleteProperty = (id) => {
    axios.delete(
      `http://localhost:8080/admin/property/${id}`,
      getAxiosAuthConfig()
    )
      .then(() => loadData())
      .catch((err) => {
        alert(
          err.response?.data?.message ||
          err.response?.data ||
          "Could not delete property."
        );
      });
  };

  return (
    <AdminLayout>
    <div className="admin-properties-page">
      <div className="admin-properties-header">
        <h1>Manage Properties</h1>
        <Link to="/add" className="admin-add-property-btn">
          Add Property
        </Link>
      </div>

      <div className="property-grid">
        {items.map((p) => (
          <div className="admin-card" key={p.id}>

            <img
              src={p.imageUrl}
              alt={p.title}
            />

            <h2>{p.title}</h2>

            <p>{p.location}</p>

            <p>₹ {p.price}</p>

            <p>Status: {p.status}</p>

            <div className="admin-btns">
              <Link
                to={`/edit/${p.id}`}
                className="admin-action-link edit"
              >
                Edit
              </Link>

              <button
                className="approve"
                onClick={() =>
                  updateStatus(p.id, "APPROVED")
                }
              >
                Approve
              </button>

              <button
                className="reject"
                onClick={() =>
                  updateStatus(p.id, "REJECTED")
                }
              >
                Reject
              </button>

              <button
                className="delete"
                onClick={() =>
                  deleteProperty(p.id)
                }
              >
                Delete
              </button>

            </div>

          </div>
        ))}
      </div>
    </div>
    </AdminLayout>
  );
}

export default AdminProperties;
