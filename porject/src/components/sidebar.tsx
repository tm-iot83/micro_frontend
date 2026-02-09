import { Link } from "react-router-dom";
import { useSidebar } from "../contexts/sideBar-context";

export default function Sidebar() {
    const {isOpen} = useSidebar();
    return (
        <div>
            {!isOpen &&
                <aside className="sidebar min-h-screen border-r">
            <ul className="decoration-none">
                <li className="side-list"><i className="fa-jelly-duo fa-regular fa-grid"></i></li>
                <li className="side-list"><i className="fa-solid fa-upload"></i></li>
               
            </ul>
        </aside>
            }
            {isOpen &&
                <aside className="sidebar min-w-225 min-h-screen border-r">
            <ul className="decoration-none">
                <li className="side-list"><i className="fa-jelly-duo fa-regular fa-grid"></i><Link className="side-link" to="/">Dashboard</Link></li>
                <li className="side-list"><i className="fa-solid fa-upload"></i><Link className="side-link" to="/upload">Upload Data</Link></li>
               
            </ul>
        </aside>
        }
        </div>
    )
}