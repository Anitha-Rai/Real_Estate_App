import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import "../styles/AdminUsers.css";
import { getAxiosAuthConfig } from "../lib/auth";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const loadUsers = () => {
    axios.get("http://localhost:8080/admin/users", getAxiosAuthConfig())
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = (id) => {
    axios.delete(`http://localhost:8080/admin/users/${id}`, getAxiosAuthConfig())
      .then(() => loadUsers());
  };

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
    <div className="admin-users-page">

      <h1>Manage Users</h1>

      <input
        className="search-box"
        placeholder="Search users..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="users-grid">

        {filtered.map((u) => (
          <div className="user-card" key={u.id}>

            <h2>{u.name}</h2>

            <p>{u.email}</p>

            <span className="role-tag">
              {u.role}
            </span>

            <button
              onClick={() => deleteUser(u.id)}
            >
              Delete User
            </button>

          </div>
        ))}

      </div>
    </div>
    </AdminLayout>
  );
}

export default AdminUsers;
