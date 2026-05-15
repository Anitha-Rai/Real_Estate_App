import { useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import "../styles/AdminNotifications.css";
import { getAxiosAuthConfig } from "../lib/auth";

function AdminNotifications() {

  const [form, setForm] = useState({
    title: "",
    message: "",
    type: "PROPERTY"
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const sendNotification = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:8080/notifications/broadcast",
        null,
        getAxiosAuthConfig({
          params: {
            title: form.title,
            message: form.message,
            type: form.type,
          },
        })
      );

      setMsg("Notification Sent Successfully");

      setForm({
        title: "",
        message: "",
        type: "PROPERTY"
      });

    } catch (error) {
      setMsg(
        error.response?.data?.message ||
        error.response?.data ||
        "Failed to send notification"
      );
    }
  };

  return (
    <AdminLayout>
    <div className="notify-page">

      <form className="notify-box" onSubmit={sendNotification}>

        <h1>Send Notification</h1>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Message"
          rows="6"
          value={form.message}
          onChange={handleChange}
          required
        />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <option value="PROPERTY">PROPERTY</option>
          <option value="MESSAGE">MESSAGE</option>
          <option value="PAYMENT">PAYMENT</option>
        </select>

        <button type="submit">
          Send To All Users
        </button>

        <p className="notify-msg">{msg}</p>

      </form>

    </div>
    </AdminLayout>
  );
}

export default AdminNotifications;
