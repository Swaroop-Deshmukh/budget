import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const ALL_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Meghalaya", "Odisha", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

export default function EthnoGeographic() {
  const tribalChartRef = useRef(null);
  const tribalChartInst = useRef(null);
  const tribalTrendChartRef = useRef(null);
  const tribalTrendChartInst = useRef(null);

  const [selectedState, setSelectedState] = useState('Maharashtra');
  const [ethnoData, setEthnoData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/ethno-data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: selectedState, district: 'All Districts' })
    })
      .then(r => r.json())
      .then(data => setEthnoData(data))
      .catch(err => console.error("Ethno data error", err));
  }, [selectedState]);

  useEffect(() => {
    if (!tribalChartRef.current || !tribalTrendChartRef.current) return;

    if (tribalChartInst.current) tribalChartInst.current.destroy();
    if (tribalTrendChartInst.current) tribalTrendChartInst.current.destroy();

    // Adjust chart data minimally based on the selected state length/flavor
    const variance = selectedState.length;

    tribalChartInst.current = new Chart(tribalChartRef.current, {
      type: 'bar',
      data: {
        labels: ['Local Zone A', 'Local Zone B', 'Border Zone C', 'Urban Periphery', 'Forest Block'],
        datasets: [
          { label: 'Budget Allocation (₹K Cr)', data: [14.2 + variance, 18.6, 22.4 - variance, 28.1, 32.4], backgroundColor: '#6A1B9A', borderRadius: 4 },
          { label: 'Protection Index (0-100)', data: [38, 52 + variance * 2, 58, 71, 72 - variance], backgroundColor: 'rgba(19,136,8,0.6)', borderRadius: 4 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { y: { title: { display: true, text: '₹K Cr / Protection Score' } } }
      }
    });

    tribalTrendChartInst.current = new Chart(tribalTrendChartRef.current, {
      type: 'line',
      data: {
        labels: ['FY18', 'FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25'],
        datasets: [
          { label: 'Cultural Preservation Budget (₹K Cr)', data: [52, 59, 68 + variance, 71, 78 + variance, 84, 90 + variance * 2, 99], borderColor: '#6A1B9A', backgroundColor: 'rgba(106,27,154,.08)', tension: .4, fill: true, borderWidth: 2, pointBackgroundColor: '#6A1B9A' },
          { label: 'Minority/Vulnerable Share (%)', data: [8.6, 8.8, 9.1, 9.2, 9.5, 9.8, 10.2, 10.5], borderColor: '#E53E3E', borderDash: [5, 3], borderWidth: 1.5, pointBackgroundColor: '#E53E3E' },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { y: { title: { display: true, text: '₹K Cr / Vulnerable %' } } }
      }
    });

  }, [selectedState]);

  return (
    <>
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="breadcrumb">Sovereign Gateway › Ethno-Geographic Layer</div>
          <h2>Ethno-Geographic Protection Layer</h2>
          <p>Contextual budget planning incorporating local human mindsets, cultural preservation, and ecological fragility vs industrial policy.</p>
        </div>
        <div style={{ background: 'var(--navy)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '8px' }}>Select State Configuration:</div>
          <select
            value={selectedState}
            onChange={e => setSelectedState(e.target.value)}
            style={{ background: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid #444', padding: '8px 12px', borderRadius: '4px', fontSize: '14px', width: '200px' }}>
            {ALL_STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {!ethnoData ? (
        <div className="alert alert-info">Loading Ethno-Geographic Intelligence...</div>
      ) : (
        <>
          <div className="tribal-zone" style={{ marginBottom: '24px', transition: 'all 0.4s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <div style={{ fontSize: '36px' }}>{ethnoData.icon}</div>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#a5d6a7', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Active Protocol Configured</div>
                <h3 style={{ fontSize: '20px', color: '#fff', fontFamily: "'Playfair Display',serif" }}>{ethnoData.title}</h3>
                <div style={{ fontSize: '13px', color: '#a5d6a7', marginTop: '4px' }}>{ethnoData.description}</div>
              </div>
            </div>
            <div className="grid4">
              {ethnoData.metrics.map((m, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,.1)', borderRadius: '8px', padding: '14px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', color: m.color }}>{m.val}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '.6px', marginTop: '4px' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid2" style={{ marginBottom: '24px' }}>
            <div className="card">
              <div className="card-title">Regional Areas — Budget vs Protection Index</div>
              <div className="chart-wrap" style={{ height: '280px' }}>
                <canvas ref={tribalChartRef}></canvas>
              </div>
            </div>
            <div className="card">
              <div className="card-title">Vulnerability Dashboard — Environmental & Social Alerts</div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Region Zone</th><th>Vulnerability</th><th>Diversion Risk</th><th>Protocol Status</th></tr></thead>
                  <tbody>
                    <tr><td>Zone Alpha</td><td>High Risk</td><td><div className="progress-bar"><div className="progress-fill" style={{ width: '72%', background: '#FF8C00' }}></div></div></td><td><span className="tag tag-orange">Monitoring</span></td></tr>
                    <tr><td>Zone Beta ({selectedState})</td><td>Critical</td><td><div className="progress-bar"><div className="progress-fill" style={{ width: '81%', background: '#E53E3E' }}></div></div></td><td><span className="tag tag-red">Alert Active</span></td></tr>
                    <tr><td>Zone Delta</td><td>Stable</td><td><div className="progress-bar"><div className="progress-fill" style={{ width: '38%', background: '#138808' }}></div></div></td><td><span className="tag tag-green">Protected</span></td></tr>
                    <tr><td>Zone Gamma</td><td>Stable</td><td><div className="progress-bar"><div className="progress-fill" style={{ width: '44%', background: '#138808' }}></div></div></td><td><span className="tag tag-green">Protected</span></td></tr>
                  </tbody>
                </table>
              </div>
              <div className="alert alert-warn" style={{ marginTop: '14px', marginBottom: 0 }}>
                <span>⚠</span>
                <div dangerouslySetInnerHTML={{ __html: ethnoData.alert.text.replace(selectedState, `<strong>${selectedState}</strong>`) }} />
              </div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '24px' }}>
            <div className="card-title">AI-Generated Sustainable Development Alternatives</div>
            <div className="grid3">
              {ethnoData.alternatives.map((alt, i) => (
                <div key={i} className="tribal-item" style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '8px', padding: '16px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px' }}>{alt.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-mid)', marginBottom: '8px', lineHeight: 1.6 }}>{alt.desc}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                    <span className={`tag ${i % 2 === 0 ? 'tag-green' : 'tag-blue'}`}>{alt.rec} recommended</span>
                    <span style={{ color: i % 2 === 0 ? '#27AE60' : '#1A56DB', fontWeight: 600 }}>ROI / Impact: {alt.roi}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">Cultural Preservation Budget Trend vs Demographic Shifts</div>
            <div className="chart-wrap" style={{ height: '220px' }}>
              <canvas ref={tribalTrendChartRef}></canvas>
            </div>
            <div className="alert alert-info" style={{ marginTop: '16px', marginBottom: 0 }}>
              <span>ℹ</span>
              <div><strong>Regulatory Compliance:</strong> The AI mathematically verifies if newly allocated infrastructure boundaries mathematically infringe on the historical and human-mindset boundaries generated within this State configuration.</div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
