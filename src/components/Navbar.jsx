import React from 'react';

export default function Navbar({ activePage, setActivePage }) {
  const navItems = [
    { id: 'home', icon: '⌂', label: 'Home' },
    { id: 'command', icon: '▦', label: 'Budget Overview' },
    { id: 'sandbox', icon: '⚙', label: 'Budget Simulator' },
    { id: 'ethno', icon: '◉', label: 'Regional Analysis' },
    { id: 'markets', icon: '◈', label: 'Market Trends' },
    { id: 'crisis', icon: '⚡', label: 'Disaster Simulator' },
    { id: 'gazette', icon: '✦', label: 'AI Reports Generator' },
  ];

  return (
    <nav>
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
          onClick={() => setActivePage(item.id)}
        >
          <span className="nav-icon">{item.icon}</span> {item.label}
        </button>
      ))}
    </nav>
  );
}
