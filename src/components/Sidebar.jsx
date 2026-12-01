
import React from 'react'
import { NavLink } from 'react-router'
import './Sidebar.css'

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <div className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>

      <h2 className="sidebar-title">
        Admin Panel
      </h2>

      <div className="sidebar-menu">

        <NavLink
          to="/dashboard"
          className="sidebar-link"
          onClick={onClose}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/profile"
          className="sidebar-link"
          onClick={onClose}
        >
          Profile
        </NavLink>

        <NavLink
          to="/settings"
          className="sidebar-link"
          onClick={onClose}
        >
          Settings
        </NavLink>

        <NavLink
          to="/reports"
          className="sidebar-link"
          onClick={onClose}
        >
          Reports
        </NavLink>

        <NavLink
          to="/help"
          className="sidebar-link"
          onClick={onClose}
        >
          Help
        </NavLink>

      </div>

    </div>
  )
}

export default Sidebar
