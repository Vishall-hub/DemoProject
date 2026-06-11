import { useState } from "react";
import Sidebar from "../../components/Sidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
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

  const [attendanceData] = useState([
    { name: "Vishal", present: 18, absent: 2 },
    { name: "Vrinda", present: 16, absent: 4 },
    { name: "Shivraj", present: 19, absent: 1 }
  ]);

  const avg =
    (
      attendanceData.reduce(
        (acc, s) =>
          acc +
          (s.present / (s.present + s.absent)) * 100,
        0
      ) / attendanceData.length
    ).toFixed(1);

  return (
    <>
      <Sidebar menu={menu} />

      <div className="faculty-container">

        {/* HEADER */}
        <div className="faculty-header">
          <h1>Attendance Analytics</h1>
          <p>Real-time student performance overview</p>
        </div>

        {/* STATS */}
        <div className="stats-grid">

          <div className="stat-card">
            <h3>{avg}%</h3>
            <span>Average Attendance</span>
          </div>

          <div className="stat-card">
            <h3>{attendanceData.length}</h3>
            <span>Total Students</span>
          </div>

        </div>

        {/* GRAPH CARD */}
        <div className="graph-card">

          <h2 className="graph-title">
            Attendance Comparison
          </h2>

          <div className="graph-container">

            <ResponsiveContainer width="100%" height={320}>

              <BarChart data={attendanceData}>

                {/* GRID */}
                <CartesianGrid
                  strokeDasharray="3 3"
                  opacity={0.3}
                />

                {/* AXES */}
                <XAxis dataKey="name" />
                <YAxis />

                {/* TOOLTIP */}
                <Tooltip />

                {/* LEGEND */}
                <Legend />

                {/* BARS */}
                <Bar
                  dataKey="present"
                  fill="#22c55e"
                  radius={[6, 6, 0, 0]}
                  name="Present"
                />

                <Bar
                  dataKey="absent"
                  fill="#ef4444"
                  radius={[6, 6, 0, 0]}
                  name="Absent"
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* TABLE */}
        <div className="attendance-table">

          <h2>Detailed Report</h2>

          <table>

            <thead>
              <tr>
                <th>Student</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Percentage</th>
              </tr>
            </thead>

            <tbody>

              {attendanceData.map((s, i) => {

                const percent =
                  (
                    (s.present /
                      (s.present + s.absent)) *
                    100
                  ).toFixed(1);

                return (
                  <tr key={i}>
                    <td>{s.name}</td>
                    <td>{s.present}</td>
                    <td>{s.absent}</td>
                    <td>{percent}%</td>
                  </tr>
                );

              })}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default ViewAttendance;