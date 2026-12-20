
import {
    FaHome,
    FaUserGraduate,
    FaBook,
    FaChartBar,
    FaSignOutAlt
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar({ activePage, setActivePage, onLogout }) {

    return (
        <aside className="sidebar">

            <h2 className="sidebar-logo">
                StudentMS
            </h2>

            <nav>
                <button
                    className={activePage === "dashboard" ? "active" : ""}
                    onClick={() => setActivePage("dashboard")}
                >
                    <FaHome /> Dashboard
                </button>

                <button
                    className={activePage === "students" ? "active" : ""}
                    onClick={() => setActivePage("students")}
                >
                    <FaUserGraduate /> Students
                </button>

                <button
                    className={activePage === "courses" ? "active" : ""}
                    onClick={() => setActivePage("courses")}
                >
                    <FaBook /> Courses
                </button>

                <button
                    className={activePage === "reports" ? "active" : ""}
                    onClick={() => setActivePage("reports")}
                >
                    <FaChartBar /> Reports
                </button>
            </nav>

            <button className="sidebar-logout" onClick={onLogout}>
                <FaSignOutAlt /> Logout
            </button>

        </aside>
    );
}

export default Sidebar;
