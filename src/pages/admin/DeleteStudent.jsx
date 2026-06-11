import { useEffect, useState } from "react";
import API from "../../services/api";
import Sidebar from "../../components/Sidebar";
import "../../pages/admin/AdminDashboard";

function DeleteStudent() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await API.get("/admin/students");
    setStudents(res.data);
  };

  const deleteStudent = async (id) => {

    if (!window.confirm("Delete Student?"))
      return;

    await API.delete(`/admin/students/${id}`);

    fetchStudents();
  };

  return (
    <div>

      <h2>Delete Student</h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {students.map((s) => (
            <tr key={s.studentId}>
              <td>{s.studentId}</td>
              <td>{s.name}</td>
              <td>{s.rollNo}</td>

              <td>
                <button
                  onClick={() =>
                    deleteStudent(s.studentId)
                  }
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default DeleteStudent;