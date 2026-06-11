import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";

import "./AdminDashboard.css";

function AdminDashboard() {

  const navigate = useNavigate();

  const menu = [
     {
    name: "Add Student",
    link: "/addstudent"
  },
  {
    name: "Delete Student",
    link: "/deletestudent"
  },
    {
      name: "Add Faculty",
      link: "/addfaculty"
    },
    {
      name: "Delete Faculty",
      link: "/deletefaculty"
    },
    {
      name: "Add Event",
      link: "/addevent"
    },
    {
      name: "Delete Event",
      link: "/deleteevent"
    }
  ];

  const adminName =
    localStorage.getItem("name") || "Administrator";

  return (
    <>
      <Sidebar menu={menu} />

      <div className="admin-container">

        <div className="admin-header">

          <div>
            <h1>Admin Dashboard</h1>

            <p>
              Welcome back, {adminName}
            </p>
          </div>

          <div className="admin-badge">
            System Administrator
          </div>

        </div>

        {/* HERO */}

        <div className="hero-card">

          <div className="hero-content">

            <h2>
              Digital Event Attendance System
            </h2>

            <p>
              Manage faculty, events and attendance
              records from one centralized dashboard.
            </p>

          </div>

        </div>

        {/* STATS */}

        <div className="stats-grid">

          <div className="stat-card">
            <h3>Faculty</h3>
            <span>Manage Staff</span>
          </div>

          <div className="stat-card">
            <h3>Events</h3>
            <span>Manage Events</span>
          </div>

          <div className="stat-card">
            <h3>Attendance</h3>
            <span>Track Records</span>
          </div>

          <div className="stat-card">
            <h3>System</h3>
            <span>Administration</span>
          </div>

        </div>

        {/* ACTIONS */}

        <h2 className="section-title">
          Quick Actions
        </h2>

        <div className="action-grid">

          <div
            className="action-card"
            onClick={() => navigate("/addfaculty")}
          >
            <div className="icon">👨‍🏫</div>

            <h3>Add Faculty</h3>

            <p>
              Register new faculty members
            </p>
          </div>

          <div
            className="action-card"
            onClick={() => navigate("/deletefaculty")}
          >
            <div className="icon">🗑️</div>

            <h3>Delete Faculty</h3>

            <p>
              Remove faculty records
            </p>
          </div>

          <div
            className="action-card"
            onClick={() => navigate("/addevent")}
          >
            <div className="icon">📅</div>

            <h3>Add Event</h3>

            <p>
              Create a new event
            </p>
          </div>

          <div
            className="action-card"
            onClick={() => navigate("/deleteevent")}
          >
            <div className="icon">❌</div>

            <h3>Delete Event</h3>

            <p>
              Remove old events
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default AdminDashboard;