import { Link } from "react-router-dom";
import "./../styles/sidebar.css";


function Sidebar({ menu }) {

  return (
    <div className="sidebar">

      <h2>DAS</h2>

      {
        menu.map((item, index) => (
          <Link
            key={index}
            to={item.link}
          >
            {item.name}
          </Link>
        ))
      }

    </div>
  );
}


const menu = [
  { name: "Add Student", link: "/addstudent" },
  { name: "Delete Student", link: "/deletestudent" },
  { name: "Add Faculty", link: "/addfaculty" },
  { name: "Delete Faculty", link: "/deletefaculty" },
  { name: "Add Event", link: "/addevent" },
  { name: "Delete Event", link: "/deleteevent" }
];


export default Sidebar;