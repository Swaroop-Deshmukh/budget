import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';

const API = 'http://localhost:8000';

const districtsMock = {
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Prayagraj', 'Noida'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi', 'Belagavi'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer']
};

export default function CommandDashboard() {
  const paradoxChartRef   = useRef(null);
  const radarChartRef     = useRef(null);
  const trendChartRef     = useRef(null);
  const allocChartRef     = useRef(null);
  
  const paradoxChartInst  = useRef(null);
  const trendChartInst    = useRef(null);
  const radarChartInst    = useRef(null);
  const allocChartInst    = useRef(null);

  const [states,         setStates]         = useState([]);
  const [selectedState,  setSelectedState]  = useState('Maharashtra');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
  
  const [allocationData, setAllocationData] = useState(null);
  const [kpis,           setKpis]           = useState(null);
  const [paradoxStates,  setParadoxStates]  = useState([]);
  const [trend,          setTrend]          = useState([]);
  const [ministries,     setMinistries]     = useState([]);
  const [radarData,      setRadarData]      = useState(null);
  const [dviData,        setDviData]        = useState(null);

  // ── Fetch Global Config ────────────────────────────────────────────────
  useEffect(() => {
    fetch(`${API}/api/state-list`).then(r => r.json()).then(data => {
      if (data.states?.length) {
        setStates(data.states);
        if (!data.states.includes('Maharashtra')) setSelectedState(data.states[0]);
      }
    }).catch(console.error);
  }, []);

  // ── Fetch ML Reactivity to Geographic Lens ─────────────────────────────────
  useEffect(() => {
    if (!selectedState) return;

    const bodyArgs = JSON.stringify({ state: selectedState, district: selectedDistrict });
    const headers = { 'Content-Type': 'application/json' };

    fetch(`${API}/api/allocate`, { method: 'POST', headers, body: JSON.stringify({ state: selectedState, total_budget_cr: 4820000 }) }).then(r => r.json()).then(setAllocationData).catch(console.error);
    fetch(`${API}/api/ministry-allocations`, { method: 'POST', headers, body: bodyArgs }).then(r => r.json()).then(setMinistries).catch(console.error);
    fetch(`${API}/api/budget-kpis`, { method: 'POST', headers, body: bodyArgs }).then(r => r.json()).then(setKpis).catch(console.error);
    fetch(`${API}/api/paradox-states`, { method: 'POST', headers, body: bodyArgs }).then(r => r.json()).then(setParadoxStates).catch(console.error);
    fetch(`${API}/api/budget-trend`, { method: 'POST', headers, body: bodyArgs }).then(r => r.json()).then(setTrend).catch(console.error);
    fetch(`${API}/api/sector-radar`, { method: 'POST', headers, body: bodyArgs }).then(r => r.json()).then(setRadarData).catch(console.error);
    fetch(`${API}/api/dvi-matrix`, { method: 'POST', headers, body: bodyArgs }).then(r => r.json()).then(setDviData).catch(console.error);
    
  }, [selectedState, selectedDistrict]);

  // ── Render Paradox chart ────────────────
  useEffect(() => {
    if (!paradoxStates.length || !paradoxChartRef.current) return;
    if (paradoxChartInst.current) paradoxChartInst.current.destroy();
    paradoxChartInst.current = new Chart(paradoxChartRef.current, {
      type: 'bar',
      data: {
        labels: paradoxStates.map(s => s.name.substring(0, 20)),
        datasets: [
          { label: 'Resource Index', data: paradoxStates.map(s => s.resource_index), backgroundColor: '#9b59b6', borderRadius: 4 },
          { label: 'GDP per capita (₹K)', data: paradoxStates.map(s => s.gdp_per_capita_k), backgroundColor: '#FF8C00', borderRadius: 4 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => v } } } }
    });
  }, [paradoxStates]);

  // ── Render Budget Trend chart ───────────────────────────
  useEffect(() => {
    if (!trend.length || !trendChartRef.current) return;
    if (trendChartInst.current) trendChartInst.current.destroy();
    trendChartInst.current = new Chart(trendChartRef.current, {
      type: 'line',
      data: {
        labels: trend.map(t => t.year),
        datasets: [
          { label: 'Total Budget', data: trend.map(t => t.total_l_cr), borderColor: '#0B1F3A', backgroundColor: 'rgba(11,31,58,.06)', tension: .4, fill: true, borderWidth: 2, pointBackgroundColor: '#0B1F3A' },
          { label: 'Capital Expenditure', data: trend.map(t => t.capex_l_cr), borderColor: '#FF8C00', backgroundColor: 'rgba(255,140,0,.06)', tension: .4, fill: true, borderWidth: 2, pointBackgroundColor: '#FF8C00', borderDash: [6, 3] }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => '₹' + v + 'L Cr' } } } }
    });
  }, [trend]);

  // ── Render Dynamic Radar chart ─────────
  useEffect(() => {
    if (!radarData || !radarChartRef.current) return;
    if (radarChartInst.current) radarChartInst.current.destroy();
    
    radarChartInst.current = new Chart(radarChartRef.current, {
      type: 'radar',
      data: {
        labels: ['Healthcare', 'Education', 'Infrastructure', 'Agriculture', 'Socio-Econ', 'Fiscal Cap'],
        datasets: [
          { label: 'Current Base (ML)', data: radarData.current, borderColor: '#FF8C00', backgroundColor: 'rgba(255,140,0,.12)', pointBackgroundColor: '#FF8C00', borderWidth: 2 },
          { label: 'AI Target Matrix',  data: radarData.target, borderColor: '#0B1F3A', backgroundColor: 'rgba(11,31,58,.05)', pointBackgroundColor: '#0B1F3A', borderDash: [5, 3], borderWidth: 2 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { r: { min: 0, max: 100 } } }
    });
  }, [radarData]);

  // ── Render Allocation chart ──────────────────────────
  useEffect(() => {
    if (!allocationData || !allocChartRef.current || !ministries.length) return;
    if (allocChartInst.current) allocChartInst.current.destroy();
    
    // Extrapolating directly from dynamic ministries payload now!
    const labels = ministries.map(m => m.ministry);
    const dataPct = ministries.map(m => m.alloc_cr / 100000); 
    const utilized = ministries.map(m => (m.alloc_cr / 100000) * (m.util_pct / 100));
    
    allocChartInst.current = new Chart(allocChartRef.current, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Allocated Vol (ML)', data: dataPct, backgroundColor: '#0B1F3A', borderRadius: 4 },
          { label: 'Utilised Vol',       data: utilized, backgroundColor: '#FF8C00', borderRadius: 4 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => v } } } }
    });
  }, [allocationData, ministries]);

  const activeDistricts = districtsMock[selectedState] || ['Alpha', 'Beta', 'Gamma', 'Delta'];

  return (
    <>
      <div className="section-header">
        <div className="breadcrumb">Sovereign Gateway › Command Dashboard</div>
        <h2>Command Dashboard — Spatial Resource Analytics</h2>
        <p>Real-time Geographic Matrix mapping structural inequalities directly against dataset macroeconomics.</p>
      </div>

      {/* Global Location Controller */}
      <div className="card" style={{ marginBottom: '24px', background: 'var(--bg-card)', padding: '16px', display: 'flex', gap: '20px', alignItems: 'center', borderLeft: '4px solid #1A56DB' }}>
        <div style={{fontWeight: 600, color: 'var(--navy)'}}>🌍 Geographic Lens:</div>
        <div style={{display: 'flex', gap: '8px', alignItems:'center'}}>
          <label style={{fontSize: '12px', color: 'var(--text-mid)', fontWeight: 600}}>STATE/UT</label>
          <select value={selectedState} onChange={e => { setSelectedState(e.target.value); setSelectedDistrict('All Districts'); }} style={{background:'#f8fafc', color:'var(--navy)', border:'1px solid var(--border)', borderRadius:'6px', padding:'6px 12px', fontSize:'14px', outline: 'none'}}>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div style={{display: 'flex', gap: '8px', alignItems:'center'}}>
          <label style={{fontSize: '12px', color: 'var(--text-mid)', fontWeight: 600}}>DISTRICT</label>
          <select value={selectedDistrict} onChange={e => setSelectedDistrict(e.target.value)} style={{background:'#f8fafc', color:'var(--navy)', border:'1px solid var(--border)', borderRadius:'6px', padding:'6px 12px', fontSize:'14px', outline: 'none'}}>
            <option value="All Districts">-- All Districts --</option>
            {activeDistricts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div style={{marginLeft: 'auto', fontSize: '12px', color: 'var(--text-light)', fontStyle: 'italic'}}>
          Live ML projections synced for {selectedDistrict === 'All Districts' ? selectedState : `${selectedDistrict}, ${selectedState}`}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid5" style={{marginBottom:'24px'}}>
        <div className="kpi"><div className="kpi-accent"></div><div className="kpi-label">{selectedDistrict === 'All Districts' ? 'State' : 'District'} Budget</div><div className="kpi-value" style={{fontSize:'22px'}}>₹{kpis ? kpis.total_budget_l_cr : '...'}L Cr</div><div className="kpi-sub"><span className="up">Real Data</span></div></div>
        <div className="kpi"><div className="kpi-accent" style={{background:'#138808'}}></div><div className="kpi-label">Capital Outlay</div><div className="kpi-value" style={{fontSize:'22px'}}>₹{kpis ? kpis.capital_outlay_l_cr : '...'}L Cr</div><div className="kpi-sub"><span className="up">Synced</span></div></div>
        <div className="kpi"><div className="kpi-accent" style={{background:'#1A56DB'}}></div><div className="kpi-label">Social Sector</div><div className="kpi-value" style={{fontSize:'22px'}}>₹{kpis ? kpis.social_sector_l_cr : '...'}L Cr</div><div className="kpi-sub"><span className="up">Synced</span></div></div>
        <div className="kpi"><div className="kpi-accent" style={{background:'#E53E3E'}}></div><div className="kpi-label">Fiscal Deficit Score</div><div className="kpi-value orange" style={{fontSize:'22px'}}>{kpis ? kpis.fiscal_deficit_pct : '...'}</div><div className="kpi-sub"><span className="down">Risk Target</span></div></div>
        <div className="kpi"><div className="kpi-accent" style={{background:'#6A1B9A'}}></div><div className="kpi-label">Fed Transfers / Pool</div><div className="kpi-value" style={{fontSize:'22px'}}>₹{kpis ? kpis.state_transfers_l_cr : '...'}L Cr</div><div className="kpi-sub"><span className="up">Synced</span></div></div>
      </div>

      {/* Resource-Wealth Paradox */}
      <div className="card" style={{marginBottom:'24px',borderLeft:'4px solid var(--saffron)'}}>
        <div className="card-title">Macro-Resource Paradox Index — Nearest Neighbor Comparison <span className="badge">ML Analyzed</span></div>
        <div className="alert alert-warn" style={{marginBottom:'16px'}}>
          <span>⚠</span>
          <div><strong>Geographic Insight:</strong> Compares {selectedDistrict === 'All Districts' ? selectedState : selectedDistrict} dynamically against states identically structured in size but varying in resource usage. Live rendering directly linked to underlying data models.</div>
        </div>
        {paradoxStates.length > 0 ? (
          <div className="grid4" style={{marginBottom:'16px'}}>
            {paradoxStates.slice(0, 4).map((s, idx) => (
              <div key={s.name} style={{background: (s.name.includes(selectedState) ? '#FFF8F0' : '#FAFAFA'), border: (s.name.includes(selectedState) ? '2px solid #FFD090' : '1px solid #E2E8F0'), borderRadius:'8px', padding:'14px', position: 'relative'}}>
                {s.name.includes(selectedState) && <div style={{position:'absolute', top: '-10px', right: '10px', background: '#FF8C00', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold'}}>TARGET AREA</div>}
                <div style={{fontSize:'12px',fontWeight:600,color: s.name.includes(selectedState) ? '#B45309' : '#0B1F3A', textTransform:'uppercase', letterSpacing:'.6px', marginBottom:'8px'}}>📌 {s.name}</div>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:'4px'}}><span style={{fontSize:'12px',color:'var(--text-light)'}}>Resource Index</span><span style={{fontSize:'12px',fontWeight:600,color:'#9b59b6'}}>{s.resource_index}</span></div>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:'4px'}}><span style={{fontSize:'12px',color:'var(--text-light)'}}>GDP / capita</span><span style={{fontSize:'12px',fontWeight:600,color:'#E53E3E'}}>₹{s.gdp_per_capita_k}K</span></div>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:'4px'}}><span style={{fontSize:'12px',color:'var(--text-light)'}}>Rev. Reinvested</span><span style={{fontSize:'12px',fontWeight:600,color:'#E65100'}}>{s.reinvest_current}%</span></div>
                <div style={{display:'flex',justifyContent:'space-between'}}><span style={{fontSize:'12px',color:'var(--text-light)'}}>AI Recommended</span><span style={{fontSize:'12px',fontWeight:600,color:'#27AE60'}}>{s.reinvest_recommended}%</span></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="alert alert-info"><span>ℹ</span><div>Loading Nearest-Neighbor telemetry models...</div></div>
        )}
        <div className="chart-wrap" style={{height:'200px'}}>
          <canvas ref={paradoxChartRef}></canvas>
        </div>
      </div>

      {/* DVI Matrix + Radar */}
      <div className="grid2" style={{marginBottom:'24px'}}>
        <div className="card">
          <div className="card-title">Development vs Investment (DVI) Matrix <span className="badge">Inefficiency Clusters</span></div>
          <div style={{marginBottom:'12px',fontSize:'12px',color:'var(--text-light)'}}>Categorizing programs locally for {selectedState} ({selectedDistrict}) based on AI fiscal telemetry.</div>
          <div className="dvi-grid">
            {dviData ? (
              <>
                <div className="dvi-cell" style={{background:'#E8F5E9'}}><div className="dvi-quadrant-label" style={{color:'#2E7D32'}}>High Spend · High Outcome ✓</div><div className="dvi-cell-items">{dviData.high_high.map(i => <div key={i} className="dvi-item" style={{background:'rgba(46,125,50,.2)',color:'#1B5E20'}}>{i}</div>)}</div></div>
                <div className="dvi-cell" style={{background:'#FFF3E0'}}><div className="dvi-quadrant-label" style={{color:'#E65100'}}>Low Spend · High Outcome ↑</div><div className="dvi-cell-items">{dviData.low_high.map(i => <div key={i} className="dvi-item" style={{background:'rgba(230,81,0,.15)',color:'#BF360C'}}>{i}</div>)}</div></div>
                <div className="dvi-cell" style={{background:'#EBF5FF'}}><div className="dvi-quadrant-label" style={{color:'#1A56DB'}}>High Spend · Low Outcome ⚠</div><div className="dvi-cell-items">{dviData.high_low.map(i => <div key={i} className="dvi-item" style={{background:'rgba(26,90,219,.15)',color:'#1565C0'}}>{i}</div>)}</div></div>
                <div className="dvi-cell" style={{background:'#FFEBEE'}}><div className="dvi-quadrant-label" style={{color:'#C62828'}}>Low Spend · Low Outcome ✗</div><div className="dvi-cell-items">{dviData.low_low.map(i => <div key={i} className="dvi-item" style={{background:'rgba(198,40,40,.15)',color:'#B71C1C'}}>{i}</div>)}</div></div>
              </>
            ) : <div style={{padding:'20px', color:'var(--text-light)'}}>Loading ML DVI Matrix...</div>}
          </div>
        </div>
        <div className="card">
          <div className="card-title">Regional Target Performance Radar</div>
          <div style={{marginBottom:'12px',fontSize:'12px',color:'var(--text-light)'}}>Real-time baseline vs AI-recommended metrics mapping local weaknesses.</div>
          <div className="chart-wrap" style={{height:'250px'}}>
            <canvas ref={radarChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* Trend + Allocation */}
      <div className="grid2" style={{marginBottom:'24px'}}>
        <div className="card">
          <div className="card-title">Fiscal Volume Trend (₹ Lakh Crore) <span className="badge">Local View</span></div>
          <div className="chart-wrap" style={{height:'240px'}}>
            <canvas ref={trendChartRef}></canvas>
          </div>
        </div>
        <div className="card">
          <div className="card-title" style={{display:'flex',justifyContent:'space-between'}}>
            <span>Sector Allocation vs Utilization Index <span className="badge">ML Computed</span></span>
          </div>
          {allocationData ? (
            <div className="chart-wrap" style={{height:'240px'}}>
              <canvas ref={allocChartRef}></canvas>
            </div>
          ) : (
            <div style={{padding:'20px',color:'var(--text-mid)',fontSize:'13px'}}>Loading ML recommendations...</div>
          )}
        </div>
      </div>

      {/* Ministry Table */}
      <div className="card">
        <div className="card-title">Live Ministerial Funding Tiers — Selected Location <span className="badge">Dynamic Tracker</span></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Ministry</th><th>Est. Region Allocation (₹ Cr)</th><th>Utilisation Rating</th><th>Status Quadrant</th></tr></thead>
            <tbody>
              {ministries.length > 0 ? ministries.map((m) => {
                return (
                  <tr key={m.rank}>
                    <td>{m.rank}</td>
                    <td>{m.ministry}</td>
                    <td>{m.alloc_cr.toLocaleString()}</td>
                    <td>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{width: m.util_pct + '%', background: m.util_pct >= 80 ? '#138808' : '#FF8C00'}}></div>
                      </div>
                      <span style={{fontSize:'11px',color:'var(--text-light)'}}>{m.util_pct}%</span>
                    </td>
                    <td><span className={`tag ${m.util_pct >= 80 ? 'tag-green' : 'tag-orange'}`}>{m.util_pct >= 80 ? 'Optimized' : 'Friction Detected'}</span></td>
                  </tr>
                )
              }) : (
                <tr><td colSpan="5" style={{textAlign:'center',color:'var(--text-light)',padding:'20px'}}>Syncing secure ledger data points...</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
