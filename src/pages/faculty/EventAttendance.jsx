import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import "./FacultyDashboard.css";

function EventAttendance() {

  const navigate = useNavigate();

  const [events, setEvents] = useState([]);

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

  useEffect(() => {

    // TEMP DATA
    setEvents([
      {
        eventId: 1,
        eventName: "Tech Fest 2026",
        eventDate: "2026-06-20",
        location: "Auditorium"
      },
      {
        eventId: 2,
        eventName: "AI Workshop",
        eventDate: "2026-06-25",
        location: "Seminar Hall"
      }
    ]);

  }, []);

  return (
    <>
      <Sidebar menu={menu} />

      <div className="faculty-container">

        <div className="faculty-header">
          <div>
            <h1>Event Attendance</h1>
            <p>Select an event to mark attendance</p>
          </div>
        </div>

        <div className="subject-grid">

          {events.map((event) => (

            <div
              key={event.eventId}
              className="subject-card"
              onClick={() =>
                navigate(
                  `/eventattendance/${event.eventId}`
                )
              }
            >

              <h3>{event.eventName}</h3>

              <p>
                📅 {event.eventDate}
              </p>

              <p>
                📍 {event.location}
              </p>

            </div>

          ))}

        </div>

      </div>
    </>
  );
}

export default EventAttendance;