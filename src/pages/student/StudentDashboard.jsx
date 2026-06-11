import Sidebar from "../../components/Sidebar";

function StudentDashboard() {

  const menu = [
    {
      name: "View Attendance",
      link: "/studentattendance"
    },
    {
      name: "Event Registration",
      link: "/eventregistration"
    }
  ];

  return (
    <>
      <Sidebar menu={menu} />

      <div style={{ marginLeft: "260px", padding: "20px" }}>
        <h1>Student Dashboard</h1>
        <p>Welcome Student</p>
      </div>
    </>
  );
}

export default StudentDashboard;