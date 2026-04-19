import React from 'react';

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <svg className="emblem" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" fill="none" stroke="#FF8C00" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="12" fill="none" stroke="#FF8C00" strokeWidth="1"/>
          <circle cx="20" cy="20" r="3" fill="#FF8C00"/>
          <line x1="20" y1="8" x2="20" y2="32" stroke="#FF8C00" strokeWidth="0.8"/>
          <line x1="8" y1="20" x2="32" y2="20" stroke="#FF8C00" strokeWidth="0.8"/>
          <line x1="11.5" y1="11.5" x2="28.5" y2="28.5" stroke="#FF8C00" strokeWidth="0.8"/>
          <line x1="28.5" y1="11.5" x2="11.5" y2="28.5" stroke="#FF8C00" strokeWidth="0.8"/>
        </svg>
        <div className="topbar-title">
          <strong>BharatBudget AI</strong>
          <span>Sovereign Budget Intelligence Platform — Ministry of Finance</span>
        </div>
      </div>
      <div className="topbar-right">
        <div className="topbar-live"><span className="live-dot"></span> Live Data</div>
        <div className="topbar-badge">Union Budget 2024-25</div>
      </div>
    </div>
  );
}
