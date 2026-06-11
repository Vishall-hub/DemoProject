import { useState } from "react";

import API from "../../services/api";

import Sidebar from "../../components/Sidebar";
import "../../pages/admin/AdminDashboard.css"; 

function AddStudent() {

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

  const [student, setStudent] = useState({
    studentId: "",
    name: "",
    rollNo: "",
    email: "",
    batch: "",
    deptId: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post("/admin/students", student);

      alert("Student Added Successfully");

      setStudent({
        studentId: "",
        name: "",
        rollNo: "",
        email: "",
        batch: "",
        deptId: ""
      });

    } catch (err) {
      alert("Failed");
    }
  };

 return (
  <>
    <Sidebar menu={menu} />

    <div className="form-page">

      <div className="admin-header">
        <div>
          <h1>Add Student</h1>
          <p>Register a new student in the system</p>
        </div>
      </div>

      <div className="form-card">

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Student ID</label>
              <input
                name="studentId"
                value={student.studentId}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Name</label>
              <input
                name="name"
                value={student.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Roll Number</label>
              <input
                name="rollNo"
                value={student.rollNo}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={student.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Batch</label>
              <input
                name="batch"
                value={student.batch}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Department</label>

              <select
                name="deptId"
                value={student.deptId}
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
            Add Student
          </button>

        </form>

      </div>

    </div>
  </>
);
}

export default AddStudent;