import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import "../styles/AdminReports.css";
import { getAxiosAuthConfig } from "../lib/auth";

function AdminReports() {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");

  const loadReports = () => {
    axios.get("http://localhost:8080/admin/reports", getAxiosAuthConfig())
      .then((res) => {
        setReports(Array.isArray(res.data) ? res.data : []);
        setError("");
      })
      .catch((err) => {
        console.log(err);
        setReports([]);
        setError(
          err.response?.data?.message ||
          "Could not load reports."
        );
      });
  };

  useEffect(() => {
    loadReports();
  }, []);

  const resolveReport = (id) => {
    axios.put(
      `http://localhost:8080/admin/report/${id}/resolve`,
      null,
      getAxiosAuthConfig()
    ).then(() => loadReports());
  };

  const deleteProperty = (propertyId) => {
    axios.delete(
      `http://localhost:8080/admin/property/reported/${propertyId}`,
      getAxiosAuthConfig()
    ).then(() => loadReports());
  };

  return (
    <AdminLayout>
      <div className="reports-page">
        <h1>Reports Center</h1>

        <div className="reports-grid">
          {reports.length === 0 ? (
            <p className="empty-msg">
              {error || "No reports found"}
            </p>
          ) : (
            reports.map((r) => (
              <div className="report-card" key={r.id}>
                <h2>{r.property?.title || "Unknown property"}</h2>

                <p>
                  <strong>Reason:</strong> {r.reason}
                </p>

                <p>
                  <strong>Reported By:</strong> {r.user?.name || "User"}
                </p>

                <p>
                  <strong>Description:</strong> {r.description || "No extra note provided"}
                </p>

                <p>
                  <strong>Status:</strong> {r.status}
                </p>

                <div className="report-btns">
                  <button
                    className="resolve"
                    onClick={() => resolveReport(r.id)}
                  >
                    Resolve
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteProperty(r.property?.id)}
                  >
                    Delete Property
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminReports;
