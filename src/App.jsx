import React, { useState } from 'react';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CommandDashboard from './pages/CommandDashboard';
import ScenarioSandbox from './pages/ScenarioSandbox';
import EthnoGeographic from './pages/EthnoGeographic';
import CapitalMarkets from './pages/CapitalMarkets';
import CrisisControl from './pages/CrisisControl';
import GazetteBureau from './pages/GazetteBureau';
import './App.css'; // Assuming empty, we can just delete this later or leave it

function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <>
      <Topbar />
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <div className={`page ${activePage === 'home' ? 'active' : ''}`}>
        {activePage === 'home' && <Home setActivePage={setActivePage} />}
      </div>

      <div className={`page ${activePage === 'command' ? 'active' : ''}`}>
        {activePage === 'command' && <CommandDashboard />}
      </div>

      <div className={`page ${activePage === 'sandbox' ? 'active' : ''}`}>
        {activePage === 'sandbox' && <ScenarioSandbox setActivePage={setActivePage} />}
      </div>

      <div className={`page ${activePage === 'ethno' ? 'active' : ''}`}>
        {activePage === 'ethno' && <EthnoGeographic />}
      </div>

      <div className={`page ${activePage === 'markets' ? 'active' : ''}`}>
        {activePage === 'markets' && <CapitalMarkets />}
      </div>

      <div className={`page ${activePage === 'crisis' ? 'active' : ''}`}>
        {activePage === 'crisis' && <CrisisControl />}
      </div>

      <div className={`page ${activePage === 'gazette' ? 'active' : ''}`}>
        {activePage === 'gazette' && <GazetteBureau />}
      </div>

      <div className="footer-nav">
        <strong style={{ color: '#fff', fontSize: '13px' }}>National Budget Analytics Portal</strong> — Ministry of Finance, Government of India &nbsp;|&nbsp;
        <span style={{ color: 'var(--saffron)' }}>Data: OpenBudgetsIndia · NITI Aayog · RBI · CAG · NSDF</span> &nbsp;|&nbsp;
        FY 2024-25 &nbsp;|&nbsp; For Official Policy Use Only &nbsp;|&nbsp; © 2024-2025
      </div>
    </>
  );
}

export default App;
