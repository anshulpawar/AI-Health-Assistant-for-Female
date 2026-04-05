import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';
import { Home, Activity, Sparkles, User } from 'lucide-react';

const Sidebar = ({ theme }) => {
  const avatarBackground = theme === 'dark' ? 'd6c2ff' : 'a98bd8';

  const navItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Tracker', icon: Activity, path: '/tracker' },
    { name: 'Vibe & Wellbeing', icon: Sparkles, path: '/vibe' },
    { name: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="brand-name">The Radiant<br/>Sanctuary</h1>
        <p className="brand-subtitle">Good Morning</p>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `nav-item float-hover ${isActive ? 'active' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} className="nav-icon" />
                <span>{item.name}</span>
                {isActive && <div className="active-indicator" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="user-profile float-hover">
        <div className="avatar">
          <img src={`https://ui-avatars.com/api/?name=Maya&background=${avatarBackground}&color=fff&rounded=true`} alt="Maya" />
        </div>
        <div className="user-info">
          <span className="user-name">Maya</span>
          <span className="user-badge">Pro Member</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
