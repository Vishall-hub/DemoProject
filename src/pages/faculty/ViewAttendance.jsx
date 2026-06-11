import Sidebar from "../../components/Sidebar";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from "recharts";

import "./FacultyDashboard.css";

function ViewAttendance() {

  const menu = [
    { name: "Mark Attendance", link: "/attendance" },
    { name: "Event Attendance", link: "/eventattendance" },
    { name: "View Attendance", link: "/viewattendance" }
  ];

  const data = [
    {
      subject: "Java",
      attendance: 90
    },
    {
      subject: "DBMS",
      attendance: 75
    },
    {
      subject: "CN",
      attendance: 80
    },
    {
      subject: "OS",
      attendance: 88
    }
  ];

  return (
    <>
      <Sidebar menu={menu} />

      <div className="faculty-container">

        <div className="faculty-header">
          <h1>Attendance Analytics</h1>
          <p>Subject wise attendance report</p>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <h3>83%</h3>
            <span>Average Attendance</span>
          </div>

        </div>

        {/* GRAPH */}

        <div className="graph-card">

          <h2 className="graph-title">
            Subject Attendance Overview
          </h2>

          <div className="graph-container">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart data={data}>

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="subject"
                />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="attendance"
                  fill="#2563eb"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* TABLE */}

        <div className="attendance-table">

          <h2>
            Detailed Report
          </h2>

          <table>

            <thead>
              <tr>
                <th>Subject</th>
                <th>Attendance %</th>
              </tr>
            </thead>

            <tbody>

              {data.map((item, index) => (

                <tr key={index}>

                  <td>{item.subject}</td>

                  <td>{item.attendance}%</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default ViewAttendance;