import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { path: '/', name: '话题广场', icon: '💬' },
    { path: '/videos', name: '短视频', icon: '🎬' },
    { path: '/profile', name: '用户信息', icon: '👤' },
    { path: '/friends', name: '好友列表', icon: '👥' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>社交平台</h2>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-text">{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
