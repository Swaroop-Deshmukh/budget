import React, { useEffect, useState } from 'react';
import IndiaMap from '../components/IndiaMap';

const heatmapStates = [
  'MH','UP','TN','KA','GJ','RJ','MP','WB','AP','BR','OR','CG','JH','PB','AS',
  'HR','UK','HP','JK','KL','GA','MN','ML','MZ','NL','TR','SK','AR'
];
const heatmapData = {
  funding:   [9,3,7,8,8,5,4,5,7,2,5,3,2,9,4,7,6,5,4,9,8,3,4,5,3,4,6,2],
  literacy:  [8,4,9,8,8,6,6,7,7,4,6,5,4,9,7,8,7,8,7,9,9,8,8,9,8,8,8,7],
  infra:     [7,3,8,7,8,5,5,6,7,2,5,3,2,8,5,7,6,5,4,8,7,3,4,5,3,4,5,2],
  density:   [9,9,8,7,6,7,7,9,8,9,7,4,5,9,6,9,5,3,2,8,9,4,3,2,2,5,2,1]
};

function getHeatColor(val) {
  if (val <= 2) return '#E53E3E';
  if (val <= 4) return '#FF8C00';
  if (val <= 6) return '#1565C0';
  if (val <= 8) return '#283593';
  return '#1a237e';
}

export default function Home({ setActivePage }) {
  const [stateNodes, setStateNodes] = useState([]);
  const [gdpClock, setGdpClock] = useState(295.8);
  const [mapLayer, setMapLayer] = useState('allocation');
  const [heatmapType, setHeatmapType] = useState('funding');
  const [selectedGeo, setSelectedGeo] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/map-data')
      .then(res => res.json())
      .then(data => setStateNodes(data))
      .catch(err => console.error("Failed to fetch map data", err));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setGdpClock((prev) => prev + 0.001);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Replaced canvas logic with react-simple-maps in IndiaMap

  const heatmapVals = heatmapData[heatmapType] || heatmapData.funding;

  return (
    <>
      <div className="hero">
        <img src="/india.svg" alt="India Map" style={{position:'absolute', right:0, top:'-5%', height:'110%', opacity:0.1, pointerEvents:'none'}} />
        <div className="hero-badge">🇮🇳 Government of India — Official Sovereign Intelligence Platform</div>
        <h1>India's <span>Budget Intelligence</span><br/>Command Centre</h1>
        <p>A sovereign-grade decision-support system enabling transparent, evidence-based allocation of public resources across sectors, states, and districts — powered by GIS mapping, AI/ML analytics, and real-time economic intelligence.</p>
        <div className="hero-actions" style={{position:'relative', zIndex:5, marginBottom:'32px'}}>
          <button className="btn btn-saffron" onClick={() => setActivePage('command')}>↗ Budget Overview</button>
          <button className="btn btn-outline" style={{background:'rgba(255,255,255,0.05)', color:'#fff',borderColor:'rgba(255,255,255,0.4)'}} onClick={() => setActivePage('sandbox')}>⚙ Budget Simulator</button>
          <button className="btn btn-outline" style={{background:'rgba(255,255,255,0.05)', color:'#fff',borderColor:'rgba(255,255,255,0.4)'}} onClick={() => setActivePage('crisis')}>⚡ Disaster Simulator</button>
        </div>
        <div className="hero-stats" style={{position:'relative', zIndex:5, borderTop:'1px solid rgba(255,255,255,.12)', paddingTop:'28px', marginTop:0}}>
          <div><div className="hero-stat-value">₹48.2L Cr</div><div className="hero-stat-label">Total Budget 2024-25</div></div>
          <div><div className="hero-stat-value">28</div><div className="hero-stat-label">States Mapped</div></div>
          <div><div className="hero-stat-value">742</div><div className="hero-stat-label">Districts Analyzed</div></div>
          <div><div className="hero-stat-value">91.4%</div><div className="hero-stat-label">AI Model Accuracy</div></div>
          <div><div className="hero-stat-value">287</div><div className="hero-stat-label">Active Schemes</div></div>
        </div>
      </div>

      <div className="card" style={{marginBottom:'24px'}}>
        <div className="card-title">National Growth Clock — Real-Time Economic Pulse</div>
        <div className="growth-clock">
          <div className="clock-item"><div className="clock-val">₹{gdpClock.toFixed(1)} Tn</div><div className="clock-label">GDP (Nominal)</div></div>
          <div className="clock-item"><div className="clock-val">₹26.1L Cr</div><div className="clock-label">Tax Collections FY25</div></div>
          <div className="clock-item"><div className="clock-val">5.1%</div><div className="clock-label">Fiscal Deficit / GDP</div></div>
          <div className="clock-item"><div className="clock-val">₹11.1L Cr</div><div className="clock-label">Capital Expenditure</div></div>
          <div className="clock-item"><div className="clock-val">8.2%</div><div className="clock-label">GDP Growth Rate</div></div>
          <div className="clock-item"><div className="clock-val">₹6.8L Cr</div><div className="clock-label">DBT Transferred</div></div>
        </div>
      </div>

      <div className="grid2" style={{marginBottom:'24px'}}>
        <div className="card">
          <div className="card-title">Three-Tier GIS Map — Central → State → District <span className="badge">Interactive</span></div>
          <div className="map-viz" style={{height:'400px', backgroundColor: '#0f172a', borderRadius: '12px', overflow: 'hidden'}}>
            <div className="map-overlay"></div>
            <IndiaMap mapLayer={mapLayer} onRegionSelect={setSelectedGeo} stateData={stateNodes} />
            
            {selectedGeo && (
              <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',background:'var(--bg-card)',padding:'20px',borderRadius:'8px',boxShadow:'0 10px 30px rgba(0,0,0,.8)',zIndex:10,width:'320px',border:'1px solid rgba(255,255,255,0.1)'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'12px'}}>
                  <div>
                    <div style={{fontSize:'11px', color:'var(--text-light)', letterSpacing:'1px', textTransform:'uppercase'}}>{selectedGeo.st_nm}</div>
                    <h3 style={{margin:0,fontSize:'18px',color:'#fff', fontWeight:600}}>{selectedGeo.district || "State Overview"}</h3>
                  </div>
                  <button onClick={() => setSelectedGeo(null)} style={{background:'transparent',border:'none',color:'var(--text-light)',cursor:'pointer',fontSize:'16px'}}>✕</button>
                </div>
                
                {selectedGeo.district ? (
                  <>
                    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px', marginBottom:'16px'}}>
                      <div style={{background:'rgba(255,255,255,0.03)', padding:'10px', borderRadius:'6px', border:'1px solid rgba(255,255,255,0.05)'}}>
                        <div style={{fontSize:'10px', color:'var(--text-light)', letterSpacing:'0.5px', textTransform:'uppercase'}}>Allocation</div>
                        <div style={{fontSize:'14px', fontWeight:600, color:'#fff'}}>₹{(Math.random()*500 + 100).toFixed(0)} Cr</div>
                      </div>
                      <div style={{background:'rgba(255,255,255,0.03)', padding:'10px', borderRadius:'6px', border:'1px solid rgba(255,255,255,0.05)'}}>
                        <div style={{fontSize:'10px', color:'var(--text-light)', letterSpacing:'0.5px', textTransform:'uppercase'}}>HDI Score</div>
                        <div style={{fontSize:'14px', fontWeight:600, color:(Math.random()>0.5?'#27AE60':'#FF8C00')}}>{(Math.random()*0.3 + 0.5).toFixed(3)}</div>
                      </div>
                      <div style={{background:'rgba(255,255,255,0.03)', padding:'10px', borderRadius:'6px', border:'1px solid rgba(255,255,255,0.05)'}}>
                        <div style={{fontSize:'10px', color:'var(--text-light)', letterSpacing:'0.5px', textTransform:'uppercase'}}>Pop Density</div>
                        <div style={{fontSize:'14px', fontWeight:600, color:'#e2e8f0'}}>{(Math.random()*800 + 200).toFixed(0)}/km²</div>
                      </div>
                      <div style={{background:'rgba(255,255,255,0.03)', padding:'10px', borderRadius:'6px', border:'1px solid rgba(255,255,255,0.05)'}}>
                        <div style={{fontSize:'10px', color:'var(--text-light)', letterSpacing:'0.5px', textTransform:'uppercase'}}>Utilization</div>
                        <div style={{fontSize:'14px', fontWeight:600, color:'#e2e8f0'}}>{(Math.random()*30 + 60).toFixed(1)}%</div>
                      </div>
                    </div>
                    
                    <div style={{fontSize:'11px',fontWeight:600,color:'var(--text-mid)',letterSpacing:'0.5px',textTransform:'uppercase',marginBottom:'8px'}}>Ongoing Mega-Projects</div>
                    <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
                      <div style={{background:'rgba(26,86,219,.1)',padding:'8px',borderRadius:'4px',borderLeft:'3px solid #1A56DB'}}>
                        <div style={{fontSize:'12px',fontWeight:600,color:'#3b82f6'}}>Rural Infrastructure Dev</div>
                        <div style={{fontSize:'11px',color:'var(--text-light)'}}>Status: Fast-Track | ETA: 2026</div>
                      </div>
                    </div>
                  </>
                ) : (
                   <div style={{fontSize:'13px', color:'var(--text-mid)', lineHeight:1.5}}>
                     Zoomed into {selectedGeo.st_nm}. Click any specific district boundary to view localized resource intelligence and granular data.
                   </div>
                )}
              </div>
            )}
            
            <div style={{position:'absolute',bottom:'12px',left:'12px',display:'flex',flexDirection:'column',gap:'6px',zIndex:5}}>
              <div className="map-legend-item"><div className="map-legend-dot" style={{background:'#27ae60'}}></div> High Allocation</div>
              <div className="map-legend-item"><div className="map-legend-dot" style={{background:'#ff8c00'}}></div> Moderate Allocation</div>
              <div className="map-legend-item"><div className="map-legend-dot" style={{background:'#e53e3e'}}></div> Under-funded</div>
              <div className="map-legend-item"><div className="map-legend-dot" style={{background:'#9b59b6'}}></div> Resource-Rich</div>
            </div>
            <div style={{position:'absolute',top:'12px',right:'12px',display:'flex',gap:'6px',zIndex:5}}>
              <button className="btn btn-sm" style={{background: mapLayer==='allocation'?'rgba(255,255,255,.2)':'rgba(255,255,255,.05)',color:'#fff',border:'1px solid rgba(255,255,255,.2)',fontSize:'11px'}} onClick={() => setMapLayer('allocation')}>Allocation</button>
              <button className="btn btn-sm" style={{background: mapLayer==='hdi'?'rgba(255,255,255,.2)':'rgba(255,255,255,.05)',color:'#fff',border:'1px solid rgba(255,255,255,.2)',fontSize:'11px'}} onClick={() => setMapLayer('hdi')}>HDI</button>
              <button className="btn btn-sm" style={{background: mapLayer==='density'?'rgba(255,255,255,.2)':'rgba(255,255,255,.05)',color:'#fff',border:'1px solid rgba(255,255,255,.2)',fontSize:'11px'}} onClick={() => setMapLayer('density')}>Density</button>
            </div>
          </div>
          <div style={{fontSize:'12px',color:'var(--text-light)',marginTop:'8px'}}>Click any node to drill down. Hover for state details. Toggle layers above.</div>
        </div>

        <div>
          <div className="card" style={{marginBottom:'16px'}}>
            <div className="card-title">Platform Capabilities — 7 Modules</div>
            <div style={{display:'flex',flexDirection:'column',gap:0}}>
              <div className="info-row"><div className="info-dot" style={{background:'#FF8C00'}}></div><div><div style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>Three-Tier GIS Interface</div><div style={{fontSize:'12px',color:'var(--text-light)'}}>Central → State → District budget drill-down</div></div></div>
              <div className="info-row"><div className="info-dot" style={{background:'#138808'}}></div><div><div style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>Resource-Wealth Paradox Module</div><div style={{fontSize:'12px',color:'var(--text-light)'}}>High resources, low GDP analysis & reinvestment</div></div></div>
              <div className="info-row"><div className="info-dot" style={{background:'#1A56DB'}}></div><div><div style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>Scenario Sandbox & XAI Engine</div><div style={{fontSize:'12px',color:'var(--text-light)'}}>What-if sliders with explainable AI rationalization</div></div></div>
              <div className="info-row"><div className="info-dot" style={{background:'#6A1B9A'}}></div><div><div style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>Ethno-Geographic Protection Layer</div><div style={{fontSize:'12px',color:'var(--text-light)'}}>Tribal lands, forests, Gondia Protocol</div></div></div>
              <div className="info-row"><div className="info-dot" style={{background:'#C62828'}}></div><div><div style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>Capital Markets Intelligence</div><div style={{fontSize:'12px',color:'var(--text-light)'}}>Nifty/Sensex, PSU tracking, FII/DII flows</div></div></div>
              <div className="info-row"><div className="info-dot" style={{background:'#E53E3E'}}></div><div><div style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>Real-Time Crisis Control Center</div><div style={{fontSize:'12px',color:'var(--text-light)'}}>Emergency fund re-routing, predictive relief</div></div></div>
              <div className="info-row"><div className="info-dot" style={{background:'#C9931A'}}></div><div><div style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>Gazette Bureau & AI Policy Advisor</div><div style={{fontSize:'12px',color:'var(--text-light)'}}>Dignitary-grade PDF reports, LLM advisor</div></div></div>
            </div>
          </div>

          <div className="grid2">
            <div className="kpi"><div className="kpi-accent"></div><div className="kpi-label">AI Efficiency Score</div><div className="kpi-value green">82/100</div><div className="kpi-sub"><span className="up">▲ 6 pts</span> from FY24</div></div>
            <div className="kpi"><div className="kpi-accent" style={{background:'#138808'}}></div><div className="kpi-label">Crisis Readiness</div><div className="kpi-value">HIGH</div><div className="kpi-sub">All protocols active</div></div>
          </div>
        </div>
      </div>

      <div className="card" style={{marginBottom:'24px'}}>
        <div className="card-title">Socio-Economic Heatmap — State-Level Overlay <span className="badge">Funding vs Need</span></div>
        <div style={{display:'grid',gridTemplateColumns:'1fr auto',gap:'20px',alignItems:'start'}}>
          <div>
            <div style={{display:'flex',gap:'8px',marginBottom:'14px'}}>
              <button className={`subtab ${heatmapType === 'funding' ? 'active' : ''}`} onClick={() => setHeatmapType('funding')} style={{fontSize:'12px',padding:'6px 12px'}}>Funding Level</button>
              <button className={`subtab ${heatmapType === 'literacy' ? 'active' : ''}`} onClick={() => setHeatmapType('literacy')} style={{fontSize:'12px',padding:'6px 12px'}}>Literacy Rate</button>
              <button className={`subtab ${heatmapType === 'infra' ? 'active' : ''}`} onClick={() => setHeatmapType('infra')} style={{fontSize:'12px',padding:'6px 12px'}}>Infra Gap</button>
              <button className={`subtab ${heatmapType === 'density' ? 'active' : ''}`} onClick={() => setHeatmapType('density')} style={{fontSize:'12px',padding:'6px 12px'}}>Pop Density</button>
            </div>
            <div className="heatmap-grid">
              {heatmapStates.map((s, i) => (
                <div key={s} className="heatmap-cell" style={{background: getHeatColor(heatmapVals[i])}} title={`${s}: ${heatmapVals[i]}/10`}>
                  <div className="heatmap-label">{s}</div>
                  <div className="heatmap-val">{heatmapVals[i]}/10</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{minWidth:'180px'}}>
            <div style={{fontSize:'12px',fontWeight:600,color:'var(--text-mid)',textTransform:'uppercase',letterSpacing:'.6px',marginBottom:'10px'}}>Legend</div>
            <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}><div style={{width:'16px',height:'16px',borderRadius:'3px',background:'#1a237e'}}></div><span style={{fontSize:'12px',color:'var(--text-mid)'}}>Very High</span></div>
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}><div style={{width:'16px',height:'16px',borderRadius:'3px',background:'#283593'}}></div><span style={{fontSize:'12px',color:'var(--text-mid)'}}>High</span></div>
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}><div style={{width:'16px',height:'16px',borderRadius:'3px',background:'#1565C0'}}></div><span style={{fontSize:'12px',color:'var(--text-mid)'}}>Moderate</span></div>
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}><div style={{width:'16px',height:'16px',borderRadius:'3px',background:'#FF8C00'}}></div><span style={{fontSize:'12px',color:'var(--text-mid)'}}>Low</span></div>
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}><div style={{width:'16px',height:'16px',borderRadius:'3px',background:'#E53E3E'}}></div><span style={{fontSize:'12px',color:'var(--text-mid)'}}>Critical</span></div>
            </div>
            <div style={{marginTop:'16px',fontSize:'12px',color:'var(--text-light)',lineHeight:1.6}}>Darker cells indicate higher values. Red zones require immediate intervention.</div>
          </div>
        </div>
      </div>

      <div className="alert alert-info">
        <span style={{fontSize:'16px'}}>ℹ</span>
        <div><strong>Data Source:</strong> OpenBudgetsIndia, Planning Commission, NITI Aayog SDG Dashboard, RBI Macroeconomic Indicators, CAG Audit Reports, NSO Census Projections. Last sync: April 15, 2025 — 08:30 IST.</div>
      </div>
    </>
  );
}
