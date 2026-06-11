import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

import AdminDashboard from "./pages/admin/AdminDashboard";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";

import AddStudent from "./pages/admin/AddStudent";
import DeleteStudent from "./pages/admin/DeleteStudent";

import AddEvent from "./pages/admin/AddEvent";
import DeleteEvent from "./pages/admin/DeleteEvent";

import AddFaculty from "./pages/admin/AddFaculty";
import DeleteFaculty from "./pages/admin/DeleteFaculty";

import EventAttendance from "./pages/faculty/EventAttendance";
import EventStudents from "./pages/faculty/EventStudents";
import SubjectStudents from "./pages/faculty/SubjectStudents";

import ViewAttendance from "./pages/faculty/ViewAttendance"; // ✅ ADDED

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARDS */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/faculty" element={<FacultyDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />

        {/* EVENT ATTENDANCE FLOW */}
        <Route path="/eventattendance" element={<EventAttendance />} />
        <Route path="/eventattendance/:eventId" element={<EventStudents />} />

        {/* SUBJECT ATTENDANCE */}
        <Route path="/faculty/subject/:subjectId" element={<SubjectStudents />} />

        {/* VIEW ATTENDANCE (GRAPH PAGE) */}
        <Route path="/viewattendance" element={<ViewAttendance />} />

        {/* ADMIN - STUDENT */}
        <Route path="/addstudent" element={<AddStudent />} />
        <Route path="/deletestudent" element={<DeleteStudent />} />

        {/* ADMIN - EVENT */}
        <Route path="/addevent" element={<AddEvent />} />
        <Route path="/deleteevent" element={<DeleteEvent />} />

        {/* ADMIN - FACULTY */}
        <Route path="/addfaculty" element={<AddFaculty />} />
        <Route path="/deletefaculty" element={<DeleteFaculty />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;