import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  const [expanded, setExpanded] = useState(false);

  // Sidebar hover state — expand when mouse is near left edge or over sidebar
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (e.clientX <= 20) {
        setExpanded(true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleMouseEnter = () => setExpanded(true);
  const handleMouseLeave = () => setExpanded(false);

  const navItems = [
    { to: '/', label: 'Dashboard', icon: '◫', end: true },
    { to: '/add', label: 'Add Product', icon: '＋', end: false },
    { to: '/update', label: 'Update Product', icon: '✎', end: false },
  ];

  return (
    <>
      <div className="sidebar-hover-zone" onMouseEnter={handleMouseEnter} />

      <aside
        className={`sidebar ${expanded ? 'expanded' : ''}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="sidebar-brand">
          <span className="sidebar-brand-icon">AP</span>
          <span className="sidebar-brand-text">Admin Panel</span>
        </div>

        <ul className="sidebar-nav">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end}>
                <span className="sidebar-nav-icon">{item.icon}</span>
                <span className="sidebar-nav-label">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
