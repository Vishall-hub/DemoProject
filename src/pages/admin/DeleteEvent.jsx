import { useEffect, useState } from "react";
import API from "../../services/api";

function DeleteEvent() {

  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const res = await API.get("/admin/events");
    setEvents(res.data);
  };

  const deleteEvent = async (id) => {

    if (!window.confirm("Delete Event?"))
      return;

    await API.delete(`/admin/events/${id}`);

    loadEvents();
  };

  return (
    <div>

      <h2>Delete Event</h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {events.map((e) => (
            <tr key={e.eventId}>

              <td>{e.eventId}</td>
              <td>{e.eventName}</td>
              <td>{e.eventDate}</td>

              <td>

                <button
                  onClick={() =>
                    deleteEvent(e.eventId)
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

export default DeleteEvent;