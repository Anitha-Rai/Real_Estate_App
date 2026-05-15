import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import UserDashboard from "./pages/UserDashboard";
import PropertyList from "./pages/PropertyList";
import AddProperty from "./pages/AddProperty";
import EditProperty from "./pages/EditProperty";
import PropertyDetails from "./pages/PropertyDetails";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProperties from "./pages/AdminProperties";
import AdminUsers from "./pages/AdminUsers";
import AdminReports from "./pages/AdminReports";
import AdminPayments from "./pages/AdminPayments";
import AdminNotifications from "./pages/AdminNotifications";
import Favorites from "./pages/Favorites";
import Shortlist from "./pages/Shortlist";
import Notifications from "./pages/Notifications";
import Messages from "./pages/Messages";
import TokenHistory from "./pages/TokenHistory";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";

const userOnly = (page) => (
  <ProtectedRoute allowedRoles={["USER"]}>{page}</ProtectedRoute>
);

const adminOnly = (page) => <AdminRoute>{page}</AdminRoute>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <Register />
            </PublicOnlyRoute>
          }
        />

        <Route path="/dashboard" element={userOnly(<UserDashboard />)} />
        <Route path="/properties" element={userOnly(<PropertyList />)} />
        <Route path="/property/:id" element={userOnly(<PropertyDetails />)} />
        <Route path="/favorites" element={userOnly(<Favorites />)} />
        <Route path="/shortlist" element={userOnly(<Shortlist />)} />
        <Route path="/notifications" element={userOnly(<Notifications />)} />
        <Route path="/messages" element={userOnly(<Messages />)} />
        <Route path="/token-history" element={userOnly(<TokenHistory />)} />

        <Route
          path="/admin/dashboard"
          element={adminOnly(<AdminDashboard />)}
        />
        <Route
          path="/admin/properties"
          element={adminOnly(<AdminProperties />)}
        />
        <Route path="/admin/users" element={adminOnly(<AdminUsers />)} />
        <Route path="/admin/reports" element={adminOnly(<AdminReports />)} />
        <Route path="/admin/payments" element={adminOnly(<AdminPayments />)} />
        <Route
          path="/admin/notifications"
          element={adminOnly(<AdminNotifications />)}
        />
        <Route path="/admin/messages" element={adminOnly(<Messages />)} />
        <Route path="/add" element={adminOnly(<AddProperty />)} />
        <Route path="/edit/:id" element={adminOnly(<EditProperty />)} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
