import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function CrisisControl() {
  const [crisisActive, setCrisisActive] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const [simQuery, setSimQuery] = useState("Category 4 Cyclone in Bay of Bengal");
  const [simData, setSimData] = useState(null);
  const [xaiResult, setXaiResult] = useState({});
  const chartRef = useRef(null);
  const chartInst = useRef(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/crisis-alerts')
      .then(res => res.json())
      .then(data => setAlerts(data))
      .catch(err => console.error(err));
  }, []);

  const runSimulation = () => {
    fetch('http://localhost:8000/api/crisis-simulate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: simQuery })
    })
    .then(r => r.json())
    .then(data => {
      setSimData(data);
      setCrisisActive(true);
    });
  };

  const analyzeAlert = (title, idx) => {
    setXaiResult(prev => ({...prev, [idx]: { loading: true }}));
    fetch('http://localhost:8000/api/crisis-analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: title })
    })
    .then(r => r.json())
    .then(data => {
      setXaiResult(prev => ({...prev, [idx]: data}));
    });
  };

  useEffect(() => {
    if (simData && simData.chart_data && chartRef.current) {
      if (chartInst.current) chartInst.current.destroy();
      chartInst.current = new Chart(chartRef.current, {
        type: 'pie',
        data: {
          labels: simData.chart_data.labels,
          datasets: [{
            data: simData.chart_data.data,
            backgroundColor: ['#1A56DB', '#FF8C00', '#138808', '#E53E3E'],
            borderWidth: 0
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#fff' } } } }
      });
    }
  }, [simData]);

  return (
    <>
      <div className="section-header">
        <div className="breadcrumb">Sovereign Gateway › Crisis Control Center</div>
        <h2>Crisis Control Center</h2>
        <p>National Emergency Fund deployment, disaster reserve routing, and predictive relief planning.</p>
      </div>

      <div className={`crisis-banner ${crisisActive ? '' : 'inactive'}`} style={!crisisActive ? {background:'#fff',border:'1px solid var(--border)',color:'var(--navy)'} : {}}>
        {!crisisActive ? (
          <div style={{textAlign:'center',padding:'40px 20px'}}>
            <div style={{fontSize:'48px',marginBottom:'16px'}}>🛡</div>
            <h3 style={{fontSize:'22px',fontFamily:"'Playfair Display',serif",marginBottom:'8px'}}>Crisis Mode is Inactive</h3>
            <p style={{color:'var(--text-mid)',marginBottom:'24px',maxWidth:'700px',margin:'0 auto 24px'}}>Paste or type a detailed intelligence report regarding an ongoing national disaster or systemic shock.</p>
            <div style={{display:'flex',justifyContent:'center',gap:'10px',flexDirection:'column',alignItems:'center'}}>
              <textarea 
                value={simQuery} 
                onChange={e => setSimQuery(e.target.value)} 
                rows={4}
                placeholder="Example: Severe tectonic landslide observed in Arunachal Pradesh cutting off logistical highways and destroying urban infrastructure..."
                style={{width:'500px',padding:'12px',borderRadius:'8px',border:'1px solid #d1d5db',background:'#f9fafb',color:'var(--navy)',resize:'vertical',fontFamily:"'Source Sans 3',sans-serif",fontSize:'14px'}} 
              />
              <button className="btn btn-red" onClick={runSimulation} style={{padding:'12px 24px',fontSize:'16px'}}>Simulate AI Vector Response ⚡</button>
            </div>
          </div>
        ) : (
          simData && (
          <>
            <div className="crisis-active-badge">CRISIS MODE ACTIVE</div>
            <h3 className="crisis-title">{simData.title}</h3>
            <p style={{color:'rgba(255,255,255,.8)',marginBottom:'20px',lineHeight:1.6,borderLeft:'3px solid #E53E3E',paddingLeft:'12px',background:'rgba(229, 62, 62, 0.05)',padding:'12px'}}><strong style={{color:'#E53E3E'}}>NLP Context Extracted:</strong> {simData.desc}</p>
            
            <div className="grid3" style={{marginBottom:'24px'}}>
              <div style={{background:'rgba(255,255,255,.1)',borderRadius:'8px',padding:'14px',border:'1px solid rgba(255,255,255,.2)'}}>
                <div style={{fontSize:'11px',color:'#ffcdd2',textTransform:'uppercase',letterSpacing:'.5px'}}>National Disaster Fund</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:'22px',color:'#fff',margin:'4px 0'}}>{simData.fund_total}</div>
                <div style={{fontSize:'12px',color:'#ffcdd2'}}>Current Balance</div>
              </div>
              <div style={{background:'rgba(255,255,255,.1)',borderRadius:'8px',padding:'14px',border:'1px solid rgba(255,255,255,.2)'}}>
                <div style={{fontSize:'11px',color:'#ffcdd2',textTransform:'uppercase',letterSpacing:'.5px'}}>Required Immediate Relief</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:'22px',color:'#fff',margin:'4px 0'}}>{simData.relief_need}</div>
                <div style={{fontSize:'12px',color:'#ffcdd2'}}>Model Estimated Need</div>
              </div>
              <div style={{background:'rgba(255,255,255,.1)',borderRadius:'8px',padding:'14px',border:'1px solid rgba(255,255,255,.2)'}}>
                <div style={{fontSize:'11px',color:'#ffcdd2',textTransform:'uppercase',letterSpacing:'.5px'}}>Fiscal Diversion Required</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:'22px',color:simData.divert_warn ? '#E53E3E' : '#fff',margin:'4px 0'}}>{simData.diversion}</div>
                <div style={{fontSize:'12px',color:simData.divert_warn ? '#E53E3E' : '#a5d6a7'}}>{simData.divert_warn ? 'Emergency re-routing needed' : 'Fund balance sufficient'}</div>
              </div>
            </div>

            <div className="grid2" style={{marginBottom:'24px'}}>
              <div style={{display:'flex',flexDirection:'column',justifyContent:'flex-start'}}>
                <h4 style={{fontSize:'14px',color:'#fff',marginBottom:'12px',fontFamily:"'Source Sans 3',sans-serif",textTransform:'uppercase',letterSpacing:'.5px'}}>Automated Action Plan Executed:</h4>
                {simData.actions.map((act, i) => (
                   <div className="crisis-item" key={i} style={{marginBottom:'10px'}}>
                    <div className="crisis-icon">{act.icon}</div>
                    <div style={{flex:1}}>
                      <div className="crisis-label" style={{color:'var(--navy)'}}>{act.label}</div>
                      <div className="crisis-sub" style={{color:'var(--text-mid)'}}>{act.sub}</div>
                    </div>
                    <div><span className={`tag ${act.color}`}>{act.tag}</span></div>
                  </div>
                ))}
              </div>
              
              <div style={{background:'rgba(255,255,255,.05)',borderRadius:'8px',padding:'16px',border:'1px solid rgba(255,255,255,.1)'}}>
                 <h4 style={{fontSize:'14px',color:'#fff',marginBottom:'12px',fontFamily:"'Source Sans 3',sans-serif",textTransform:'uppercase',letterSpacing:'.5px'}}>Visual Budget Diversion Breakdown</h4>
                 <div style={{height:'220px'}}>
                   <canvas ref={chartRef}></canvas>
                 </div>
              </div>
            </div>

            <button className="btn" style={{background:'#fff',color:'#b71c1c',marginTop:'12px',width:'100%'}} onClick={() => {setCrisisActive(false); setSimData(null);}}>Stand Down Protocol & Reset Board</button>
          </>
          )
        )}
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">Disaster Reserve Status</div>
          <div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
            <div>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:'6px'}}><span style={{fontSize:'13px',fontWeight:600}}>National Disaster Response Fund (NDRF)</span><span style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>82% Full</span></div>
              <div className="progress-bar"><div className="progress-fill" style={{width:'82%',background:'#27AE60'}}></div></div>
              <div style={{fontSize:'11px',color:'var(--text-light)',marginTop:'4px'}}>Target: ₹40,000 Cr | Current: ₹32,800 Cr</div>
            </div>
            <div>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:'6px'}}><span style={{fontSize:'13px',fontWeight:600}}>State Disaster Response Funds (SDRF)</span><span style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>64% Full</span></div>
              <div className="progress-bar"><div className="progress-fill" style={{width:'64%',background:'#FF8C00'}}></div></div>
              <div style={{fontSize:'11px',color:'var(--text-light)',marginTop:'4px'}}>Target: ₹28,000 Cr | Current: ₹17,920 Cr</div>
            </div>
            <div>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:'6px'}}><span style={{fontSize:'13px',fontWeight:600}}>PM CARES Buffer</span><span style={{fontSize:'13px',fontWeight:600,color:'var(--navy)'}}>91% Full</span></div>
              <div className="progress-bar"><div className="progress-fill" style={{width:'91%',background:'#1A56DB'}}></div></div>
              <div style={{fontSize:'11px',color:'var(--text-light)',marginTop:'4px'}}>Unallocated reserves available for immediate medical crises.</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Live Disaster Alerts (ReliefWeb India API) <span className="badge">Real-time</span></div>
          {alerts.length > 0 ? (
            <div style={{display:'flex',gap:'12px',flexDirection:'column',marginTop:'12px'}}>
              {alerts.map((alert, idx) => (
                <div key={idx} style={{border:'1px solid var(--border)',borderRadius:'8px',padding:'12px',display:'flex',flexDirection:'column'}}>
                  <div style={{display:'flex', width:'100%', justifyContent:'space-between', alignItems:'center'}}>
                    <div>
                      <div style={{fontSize:'13px',fontWeight:600}}><a href={alert.link} target="_blank" rel="noreferrer" style={{color:'inherit',textDecoration:'none'}}>{alert.title}</a></div>
                      <div style={{fontSize:'11px',color:'var(--text-light)'}}>{new Date(alert.date).toLocaleString()}</div>
                    </div>
                    <button className="btn btn-outline btn-sm" onClick={() => analyzeAlert(alert.title, idx)}>Analyze Impact</button>
                  </div>
                  
                  {xaiResult[idx] && (
                    <div style={{marginTop:'12px', padding:'12px', background:'rgba(26, 86, 219, 0.05)', borderRadius:'6px', borderLeft:'3px solid #1A56DB'}}>
                      {xaiResult[idx].loading ? (
                        <span style={{fontSize:'12px',color:'var(--navy)'}}>XAI generating analysis...</span>
                      ) : (
                        <>
                          <div style={{fontSize:'12px',color:'var(--navy)',lineHeight:1.5,marginBottom:'8px'}}><strong>XAI Diagnosis:</strong> {xaiResult[idx].xai_explanation}</div>
                          <div style={{display:'flex',gap:'6px',flexWrap:'wrap'}}>
                            {xaiResult[idx].recommended_sectors.map((s,i)=><span key={i} className="tag tag-blue" style={{fontSize:'10px'}}>{s}</span>)}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="alert alert-info" style={{marginBottom:'16px'}}>
              <span>ℹ</span>
              <div>Fetching live alerts from ReliefWeb API...</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
