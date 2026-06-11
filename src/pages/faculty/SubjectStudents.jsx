import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../services/api";
import "./subjectStudent.css";

function StudentSubject() {
  const { subjectId } = useParams();

  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    API.get(`/subjects/${subjectId}/students`)
      .then((res) => {
        console.log("Students:", res.data);
        setStudents(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [subjectId]);

  const handleStatusChange = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const saveAttendance = async () => {
    const payload = students.map((student) => ({
      studentId: student.studentId,
      subjectId: Number(subjectId),
      status: attendance[student.studentId] || "PRESENT",
    }));

    console.log("PAYLOAD => ", payload);

    try {
      const response = await API.post(
        "/faculty/mark",
        payload
      );

      console.log(response.data);
      alert("Attendance Saved Successfully");
    } catch (error) {
      console.log("ERROR RESPONSE", error.response);
      console.log("ERROR DATA", error.response?.data);
      console.log("PAYLOAD", payload);
    }
  };

 return (
  <div className="attendance-container">
    <div className="attendance-header">
      <h2>Student Attendance</h2>

      <div className="attendance-stats">
        <div className="stat-card present">
          <h3>
            {
              Object.values(attendance).filter(
                (s) => s === "PRESENT"
              ).length
            }
          </h3>
          <p>Present</p>
        </div>

        <div className="stat-card absent">
          <h3>
            {
              Object.values(attendance).filter(
                (s) => s === "ABSENT"
              ).length
            }
          </h3>
          <p>Absent</p>
        </div>

        <div className="stat-card total">
          <h3 >{students.length}</h3>
          <p>Total Students</p>
        </div>
      </div>
    </div>

    <div className="table-card">
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Attendance</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.studentId}>
              <td>{student.rollNo}</td>

              <td>{student.name}</td>

              <td>
                <select
                  className={
                    attendance[student.studentId] ===
                    "ABSENT"
                      ? "status-select absent"
                      : "status-select present"
                  }
                  value={
                    attendance[student.studentId] ||
                    "PRESENT"
                  }
                  onChange={(e) =>
                    handleStatusChange(
                      student.studentId,
                      e.target.value
                    )
                  }
                >
                  <option value="PRESENT">
                    Present
                  </option>

                  <option value="ABSENT">
                    Absent
                  </option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <button
      className="save-btn"
      onClick={saveAttendance}
    >
      Save Attendance
    </button>
  </div>
);
}

export default StudentSubject;