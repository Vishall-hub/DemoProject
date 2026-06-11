import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import API from "../../services/api";

function FacultyDashboard() {

  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);

  const name = localStorage.getItem("name");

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

  useEffect(() => {

    const facultyId =
      localStorage.getItem("facultyId");

    if (facultyId) {
API.get(`/subjects/faculty/${facultyId}`)

        .then((res) => {
          setSubjects(res.data);
        })
        .catch((err) => {
          console.log(err);
        });

    }

  }, []);

  return (
    <>
      <Sidebar menu={menu} />

      <div
        style={{
          marginLeft: "260px",
          padding: "25px",
          minHeight: "100vh",
          background: "#f5f7fb"
        }}
      >

        <h1>Faculty Dashboard</h1>

        <h2
          style={{
            marginTop: "10px",
            color: "#444"
          }}
        >
          Welcome, {name}
        </h2>

        <h3
          style={{
            marginTop: "30px",
            marginBottom: "20px"
          }}
        >
          My Subjects
        </h3>

        {subjects.length === 0 ? (

          <p>No Subjects Found</p>

        ) : (

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "20px"
            }}
          >

            {subjects.map((subject) => (

              <button
                key={subject.subjectId}
                onClick={() =>
                  navigate(
                    `/faculty/subject/${subject.subjectId}`
                  )
                }
                style={{
                  background: "#ffffff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "25px",
                  cursor: "pointer",
                  textAlign: "left",
                  boxShadow:
                    "0 2px 10px rgba(0,0,0,0.08)",
                  transition: "0.3s"
                }}
              >

                <h3
                  style={{
                    marginBottom: "10px",
                    color: "#222"
                  }}
                >
                  {subject.subjectName}
                </h3>

                <p
                  style={{
                    color: "#666"
                  }}
                >
                  {subject.subjectCode}
                </p>

              </button>

            ))}

          </div>

        )}

      </div>
    </>
  );
}

export default FacultyDashboard;