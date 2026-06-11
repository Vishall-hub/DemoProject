import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/login.css";

function Login() {

  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      const response = await API.post("/auth/login", {
        username: id,
        password: password
      });

      const {
        role,
        name,
        username,
        facultyId,
        studentId,
        userId,
        email,
        rollNo
      } = response.data;

      localStorage.setItem("role", role);
      localStorage.setItem("name", name || username);
      localStorage.setItem("userId", userId);

      if (facultyId) {
        localStorage.setItem("facultyId", facultyId);
      }

      if (studentId) {
        localStorage.setItem("studentId", studentId);
      }

      if (email) {
        localStorage.setItem("email", email);
      }

      if (rollNo) {
        localStorage.setItem("rollNo", rollNo);
      }

      switch (role) {

        case "ADMIN":
          navigate("/admin");
          break;

        case "FACULTY":
          navigate("/faculty");
          break;

        case "STUDENT":
          navigate("/student");
          break;

        default:
          setError("Invalid Role");
      }

    } catch (err) {

      console.error(err);

      setError(
        typeof err.response?.data === "string"
          ? err.response.data
          : "Invalid Username or Password"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="login-page">

      <div className="login-left">

        <div className="overlay">

        <h1 className="title">Digital Attendance System</h1>

          <p>
            Smart Attendance & Event Management Platform
          </p>

          <div className="features">

            <div>✓ Attendance Tracking</div>

            <div>✓ Event Management</div>

            <div>✓ Faculty Dashboard</div>

            <div>✓ Student Analytics</div>

          </div>

        </div>

      </div>

      <div className="login-right">

        <form
          className="login-card"
          onSubmit={handleLogin}
        >

          <div className="logo-circle">
            🎓
          </div>

          <h2>Welcome Back</h2>

          <p className="subtitle">
            Login to continue
          </p>

          {error && (
            <div className="error-box">
              {error}
            </div>
          )}

          <div className="input-group">

            <label>Username</label>

            <input
              type="text"
              placeholder="Enter Username"
              value={id}
              onChange={(e) =>
                setId(e.target.value)
              }
              required
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>

          <button
            type="submit"
            disabled={loading}
          >
            {
              loading
                ? "Signing In..."
                : "Login"
            }
          </button>

        </form>

      </div>

    </div>

  );

}

export default Login;