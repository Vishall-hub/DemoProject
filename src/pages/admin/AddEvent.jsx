import { useState } from "react";
import API from "../../services/api";
import Sidebar from "../../components/Sidebar";
import "../../pages/admin/AdminDashboard.css";

function AddEvent() {

  const menu = [
    { name: "Add Student", link: "/addstudent" },
    { name: "Delete Student", link: "/deletestudent" },
    { name: "Add Faculty", link: "/addfaculty" },
    { name: "Delete Faculty", link: "/deletefaculty" },
    { name: "Add Event", link: "/addevent" },
    { name: "Delete Event", link: "/deleteevent" }
  ];

  const [event, setEvent] = useState({
    eventName: "",
    eventType: "",
    eventDate: "",
    location: "",
    facultyId: ""
  });

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post("/admin/events", event);

      alert("Event Added Successfully");

      setEvent({
        eventName: "",
        eventType: "",
        eventDate: "",
        location: "",
        facultyId: ""
      });

    } catch (err) {
      alert("Failed To Add Event");
      console.log(err);
    }
  };

  return (
    <>
      <Sidebar menu={menu} />

      <div className="form-page">

        <div className="admin-header">
          <div>
            <h1>Add Event</h1>
            <p>Create a new event in the system</p>
          </div>

          <div className="admin-badge">
            Event Management
          </div>
        </div>

        <div className="form-card">

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="form-group">
                <label>Event Name</label>
                <input
                  type="text"
                  name="eventName"
                  value={event.eventName}
                  onChange={handleChange}
                  placeholder="Tech Fest 2026"
                />
              </div>

              <div className="form-group">
                <label>Event Type</label>

                <select
                  name="eventType"
                  value={event.eventType}
                  onChange={handleChange}
                >
                  <option value="">
                    Select Event Type
                  </option>

                  <option value="Workshop">
                    Workshop
                  </option>

                  <option value="Seminar">
                    Seminar
                  </option>

                  <option value="Conference">
                    Conference
                  </option>

                  <option value="Hackathon">
                    Hackathon
                  </option>

                  <option value="Cultural">
                    Cultural
                  </option>

                </select>
              </div>

              <div className="form-group">
                <label>Event Date</label>

                <input
                  type="date"
                  name="eventDate"
                  value={event.eventDate}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Location</label>

                <input
                  type="text"
                  name="location"
                  value={event.location}
                  onChange={handleChange}
                  placeholder="Auditorium"
                />
              </div>

              <div className="form-group">
                <label>Faculty ID</label>

                <input
                  type="text"
                  name="facultyId"
                  value={event.facultyId}
                  onChange={handleChange}
                  placeholder="FAC001"
                />
              </div>

            </div>

            <button
              type="submit"
              className="submit-btn"
            >
              Add Event
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default AddEvent;