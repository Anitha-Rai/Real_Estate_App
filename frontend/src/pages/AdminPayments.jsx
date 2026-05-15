import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import "../styles/AdminPayments.css";
import { getAxiosAuthConfig } from "../lib/auth";

function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8080/admin/transactions", getAxiosAuthConfig())
      .then((res) => {
        setPayments(Array.isArray(res.data) ? res.data : []);
        setError("");
      })
      .catch((err) => {
        console.log(err);
        setPayments([]);
        setError(
          err.response?.data?.message ||
          "Could not load payment details."
        );
      });
  }, []);

  const totalRevenue = payments
    .filter((p) => p.status === "SUCCESS")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  return (
    <AdminLayout>
      <div className="payments-page">
        <h1>Payments Monitoring</h1>

        <div className="revenue-box">
          Total Revenue: Rs {totalRevenue}
        </div>

        <div className="payments-table">
          <div className="table-head">
            <span>ID</span>
            <span>User</span>
            <span>Property</span>
            <span>Amount</span>
            <span>Status</span>
          </div>

          {payments.length === 0 ? (
            <div className="table-row">
              <span>{error || "No payment records found."}</span>
              <span>-</span>
              <span>-</span>
              <span>-</span>
              <span>-</span>
            </div>
          ) : (
            payments.map((p) => (
              <div className="table-row" key={p.id}>
                <span>{p.id}</span>
                <span>{p.user?.name || "Unknown user"}</span>
                <span>{p.property?.title || "Unknown property"}</span>
                <span>Rs {p.amount}</span>
                <span className={p.status.toLowerCase()}>
                  {p.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminPayments;
