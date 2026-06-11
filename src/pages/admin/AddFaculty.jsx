import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../pages/admin/AdminDashboard.css";

function AddFaculty() {

  const menu = [
    { name: "Add Student", link: "/addstudent" },
    { name: "Delete Student", link: "/deletestudent" },
    { name: "Add Faculty", link: "/addfaculty" },
    { name: "Delete Faculty", link: "/deletefaculty" },
    { name: "Add Event", link: "/addevent" },
    { name: "Delete Event", link: "/deleteevent" }
  ];

  const [faculty, setFaculty] = useState({
    facultyId: "",
    name: "",
    email: "",
    department: ""
  });

  const handleChange = (e) => {
    setFaculty({
      ...faculty,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // API call yahan lagegi
    console.log(faculty);
  };

  return (
    <>
      <Sidebar menu={menu} />

      <div className="form-page">

        <div className="admin-header">
          <div>
            <h1>Add Faculty</h1>
            <p>Register a new faculty member</p>
          </div>
        </div>

        <div className="form-card">

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="form-group">
                <label>Faculty ID</label>
                <input
                  name="facultyId"
                  value={faculty.facultyId}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Name</label>
                <input
                  name="name"
                  value={faculty.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={faculty.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Department</label>

                <select
                  name="department"
                  value={faculty.department}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  <option value="1">Computer Science</option>
                  <option value="2">Mechanical</option>
                  <option value="3">Civil</option>
                  <option value="4">Electrical</option>
                </select>

              </div>

            </div>

            <button
              type="submit"
              className="submit-btn"
            >
              Add Faculty
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default AddFaculty;