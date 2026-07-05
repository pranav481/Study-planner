import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        sessionStorage.removeItem('isLoggedIn');
        navigate('/login');
    };

    return (
        <aside className="sidebar">
            <div className="brand">StudyPlanner</div>
            <ul>
                <li><NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink></li>
                <li><NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>Dashboard</NavLink></li>
                <li><NavLink to="/planner" className={({ isActive }) => (isActive ? "active" : "")}>Study Planner</NavLink></li>
                <li><NavLink to="/progress" className={({ isActive }) => (isActive ? "active" : "")}>Progress Tracker</NavLink></li>
                <li><NavLink to="/tasks" className={({ isActive }) => (isActive ? "active" : "")}>Task Manager</NavLink></li>
                <li><NavLink to="/goals" className={({ isActive }) => (isActive ? "active" : "")}>Goals</NavLink></li>
                <li><NavLink to="/notes" className={({ isActive }) => (isActive ? "active" : "")}>Notes</NavLink></li>
            </ul>
            <div className="sidebar-bottom">
                <button 
                    onClick={handleLogout} 
                    className="btn"
                    style={{ width: '100%', backgroundColor: '#e74c3c' }} /* override accent just for logout */
                >
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Navbar;
