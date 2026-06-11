import { useState } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import "./FacultyDashboard.css";

function EventStudents() {

  const { eventId } = useParams();

  const menu = [
    {
      name: "Mark Attendance",
      link: "/attendance"
    },
    {
      name: "Event Attendance",
      link: "/eventattendance"
    },
    {
      name: "View Attendance",
      link: "/viewattendance"
    }
  ];

  const [students] = useState([
    {
      studentId: "STU001",
      rollNo: "22CSE001",
      name: "Vishal Baretha"
    },
    {
      studentId: "STU002",
      rollNo: "22CSE002",
      name: "Vrinda Sharma"
    },
    {
      studentId: "STU003",
      rollNo: "22CSE003",
      name: "Shivraj Singh"
    }
  ]);

  const [attendance, setAttendance] =
    useState({});

  const toggleAttendance = (id) => {

    setAttendance({
      ...attendance,
      [id]: !attendance[id]
    });

  };

  const saveAttendance = () => {

    console.log(attendance);

    alert("Attendance Saved");
  };

  return (
    <>
      <Sidebar menu={menu} />

      <div className="faculty-container">

        <div className="faculty-header">

          <div>
            <h1>
              Event Attendance
            </h1>

            <p>
              Event ID : {eventId}
            </p>
          </div>

        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <h3>
              {students.length}
            </h3>
            <span>
              Registered Students
            </span>
          </div>

        </div>

        <div className="attendance-table">

          <table>

            <thead>

              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.studentId}>

                  <td>
                    {student.rollNo}
                  </td>

                  <td>
                    {student.name}
                  </td>

                  <td>

                    <button
                      className={
                        attendance[
                          student.studentId
                        ]
                          ? "present-btn"
                          : "absent-btn"
                      }
                      onClick={() =>
                        toggleAttendance(
                          student.studentId
                        )
                      }
                    >

                      {attendance[
                        student.studentId
                      ]
                        ? "Present"
                        : "Absent"}

                    </button>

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
    </>
  );
}

export default EventStudents;