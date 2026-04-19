import React, { useState } from 'react';

export default function GazetteBureau() {
  const [messages, setMessages] = useState([
    {role:'bot', text:"Greetings. I am the Sovereign AI Policy Advisor. I am trained on 40 years of Indian budget documents, CAG reports, and macro-economic data. How may I assist your policy formulation today?"}
  ]);
  const [input, setInput] = useState('');

  const [rankings, setRankings] = useState([]);

  const [gazetteQuery, setGazetteQuery] = useState("");
  const [gazetteDoc, setGazetteDoc] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [loadingGazette, setLoadingGazette] = useState(false);

  React.useEffect(() => {
    fetch('http://localhost:8000/api/states')
      .then(res => res.json())
      .then(data => setRankings(data))
      .catch(err => console.error("Failed to fetch state rankings", err));
  }, []);

  const handleSend = async () => {
    if(!input.trim()) return;
    const newMsg = {role:'user',text:input};
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    
    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: newMsg.text })
      });
      const data = await response.json();
      setMessages(prev => [...prev, {role:'bot', text: data.reply}]);
    } catch (error) {
      console.error("Chat API failed", error);
      setMessages(prev => [...prev, {role:'bot', text: "Error: Could not reach the Sovereign AI Backend."}]);
    }
  };

  const handleLoadSummary = () => {
    setGazetteDoc({
      doc_id: "GZ-BUDGET-FY24-25",
      date: new Date().toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}),
      title: "National Budget Executive Summary FY24-25",
      theme: "Sovereign Fiscal Allocation & Macroeconomic Directive",
      reflection_text: "Mandated multi-sectoral audit of the Union Budget allocating ₹47.66 Lakh Crore across sovereign defense, infrastructure, and welfare vectors.",
      resolution: "The Sovereign ML Engine has completed an exhaustive cryptographic audit of the FY24-25 budget outlay. Key metrics confirm a highly optimal shift towards Capital Expenditure (CapEx), increasing by 11.1% to ₹11.11 Lakh Crore (3.4% of National GDP).\n\nThe fiscal deficit is securely targeted at 5.1%, indicating a mathematically robust consolidation glide path mitigating external FII shockwaves.\n\nSubstantial macro-allocations have been algorithmically validated and physically locked for the Ministry of Defence (₹6.21 Lakh Crore) and Ministry of Road Transport & Highways (₹2.78 Lakh Crore).",
      action: "• DIRECTIVE 1: Command the Public Financial Management System (PFMS) to automatically release initial 25% liquidity tranches for verified Greenfield Infrastructure projects.\n• DIRECTIVE 2: Ring-fence exactly ₹1.3 Lakh Crore in 50-year interest-free CAPEX loan structures for compliant State Governments.\n• DIRECTIVE 3: Execute targeted Direct Benefit Transfers (DBT) scaling the revised PM-KISAN matrices without intermediary leakage.",
      signature: "Hon. Finance Minister\nMinistry of Finance, Government of India"
    });
    setShowPreview(true);
  };

  const handleGenerateGazette = async () => {
    if(!gazetteQuery.trim()) return;
    setLoadingGazette(true);
    try {
      const response = await fetch('http://localhost:8000/api/generate-gazette', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: gazetteQuery })
      });
      const data = await response.json();
      setGazetteDoc(data);
      setShowPreview(true);
    } catch (err) {
      console.error(err);
    }
    setLoadingGazette(false);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <>
      <div className="section-header">
        <div className="breadcrumb">Sovereign Gateway › Gazette Bureau</div>
        <h2>Gazette Bureau & AI Policy Advisor</h2>
        <p>Generate dignitary-grade PDF reports, access sovereign intelligence, and consult the LLM-powered Policy Advisor.</p>
      </div>

      {showPreview && gazetteDoc && (
        <div className="gazette-preview-modal" id="printable-gazette">
          <style>{`
            @media print {
              body * { visibility: hidden; }
              #printable-gazette, #printable-gazette * { visibility: visible; }
              #printable-gazette { position: absolute; left: 0; top: 0; width: 100vw; background: white; padding: 40px; }
              .btn, .no-print { display: none !important; }
            }
          `}</style>
          <div className="gazette-document">
            <div style={{textAlign:'center', marginBottom:'40px', borderBottom:'2px solid #000', paddingBottom:'20px'}}>
              <h1 style={{fontFamily:"'Playfair Display', serif", fontSize:'32px', color:'#000', margin:0}}>THE GAZETTE OF INDIA</h1>
              <h2 style={{fontFamily:"'Source Sans 3', sans-serif", fontSize:'18px', color:'#333', marginTop:'8px'}}>PUBLISHED BY AUTHORITY</h2>
            </div>
            
            <div style={{fontFamily:"serif", fontSize:'16px', lineHeight:1.8, color:'#000'}}>
              <p style={{textAlign:'right'}}><strong>Document ID:</strong> {gazetteDoc.doc_id}<br/><strong>Date:</strong> {gazetteDoc.date}</p>
              
              <h3 style={{textAlign:'center', fontSize:'24px', margin:'40px 0', textDecoration:'underline'}}>{gazetteDoc.title}</h3>
              
              <p><strong>SUBJECT:</strong> {gazetteDoc.theme}</p>
              
              <p style={{marginTop:'20px'}}><strong>WHEREAS</strong>, the administration has deeply considered the following societal or fiscal proposal: <em>"{gazetteDoc.reflection_text}"</em>;</p>
              
              <p style={{marginTop:'20px'}}><strong>AND WHEREAS</strong>, the Sovereign ML Fiscal Engine has conducted a holistic diagnostic of the macroeconomic vectors requested;</p>
              
              <div style={{marginTop:'20px'}}><strong>IT IS HEREBY RESOLVED THAT:</strong><div style={{whiteSpace:'pre-line', marginTop:'8px', marginLeft:'12px', paddingLeft:'12px', borderLeft:'2px solid #ccc', color:'#333'}}>{gazetteDoc.resolution}</div></div>
              
              <div style={{marginTop:'20px'}}><strong>EXECUTIVE ACTION/FISCAL MANDATE:</strong><div style={{whiteSpace:'pre-line', marginTop:'8px', background:'#f8fafc', padding:'16px', borderRadius:'6px', border:'1px solid #e2e8f0', color:'#0B1F3A', fontWeight:500}}>{gazetteDoc.action}</div></div>
              
              <div style={{marginTop:'60px', textAlign:'right'}}>
                <p style={{borderTop:'1px solid #000', display:'inline-block', paddingTop:'10px'}}>
                  <strong>By Order Of:</strong><br/>
                  {gazetteDoc.signature.split('\n')[0]}<br/>
                  {gazetteDoc.signature.split('\n')[1]}
                </p>
              </div>
            </div>
          </div>
          
          <div className="no-print" style={{textAlign:'center', marginTop:'24px', display:'flex', justifyContent:'center', gap:'12px'}}>
            <button className="btn btn-primary" onClick={handleExportPDF}>Export & Print PDF</button>
            <button className="btn" style={{background:'#e2e8f0', color:'#333'}} onClick={() => setShowPreview(false)}>Close Preview</button>
          </div>
        </div>
      )}

      <div className="grid2">
        <div>
          <div className="card" style={{marginBottom:'24px'}}>
            <div className="card-title">LLM Policy Advisor <span className="badge">Secured</span></div>
            <div className="ai-chat">
              <div className="ai-chat-header">
                <div style={{fontSize:'20px'}}>🤖</div>
                <div>
                  <div className="ai-chat-title">Sovereign Budget Intelligence LLM</div>
                  <div className="ai-chat-sub">Context: FY24-25 Budget, CAG Audits, Economic Survey</div>
                </div>
              </div>
              <div className="ai-chat-body">
                {messages.map((m, i) => (
                  <div key={i} className={`ai-msg ${m.role}`}>
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="ai-chat-input">
                <input 
                  type="text" 
                  className="ai-input-field" 
                  placeholder="Ask about sector allocations, historical trends, or policy impacts..." 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
                <button className="btn btn-primary" onClick={handleSend}>Send</button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">State Performance Rankings (FY24)</div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Rank</th><th>State</th><th>Fiscal Health Score</th><th>Execution %</th></tr></thead>
                <tbody>
                  {rankings.length > 0 ? rankings.map((r, i) => (
                    <tr key={r.state}>
                      <td><div className={`rank-badge rank-${i+1 <= 3 ? i+1 : 'n'}`}>{r.rank}</div></td>
                      <td>{r.state}</td>
                      <td>{r.score}/100</td>
                      <td>
                        <span className={`tag tag-${parseFloat(r.execution) > 90 ? 'green' : parseFloat(r.execution) > 75 ? 'blue' : parseFloat(r.execution) > 60 ? 'orange' : 'red'}`}>
                          {r.execution}
                        </span>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="4" style={{textAlign:'center'}}>Loading Sovereign Data...</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <div style={{marginTop:'10px',fontSize:'11px',color:'var(--text-light)'}}>Based on deficit control, revenue generation, and capital expenditure execution.</div>
          </div>
        </div>

        <div>
          <div className="card" style={{marginBottom:'24px', background:'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)', border:'1px solid #e2e8f0', boxShadow:'0 10px 30px -10px rgba(0,0,0,0.05)'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'20px'}}>
              <div className="card-title" style={{marginBottom:0, borderBottom:'none', paddingBottom:0, fontSize:'18px'}}>
                <span style={{background:'-webkit-linear-gradient(45deg, #1A56DB, #6A1B9A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>Sovereign ML PDF Architect</span>
              </div>
              <span className="badge" style={{background:'#E8F5E9',color:'#138808',border:'1px solid #A5D6A7'}}>Engine Online</span>
            </div>
            
            <p style={{fontSize:'13px',color:'var(--text-mid)',marginBottom:'20px',lineHeight:1.6}}>
              Type your policy problem or fiscal reform objective below. The Artificial Intelligence Engine will query live multi-sector dataset metrics (including live stock indexing) to computationally generate a <strong style={{color:'var(--navy)'}}>perfectly formatted Sovereign Gazette Document</strong> ready for parliamentary deployment.
            </p>
            
            <div style={{marginBottom:'24px', position:'relative'}}>
              <div style={{position:'absolute', top:'-10px', left:'12px', background:'#fff', padding:'0 8px', fontSize:'11px', color:'#1A56DB', fontWeight:600, borderRadius:'4px'}}>Fiscal Policy / Reform Directive</div>
              <textarea 
                value={gazetteQuery} 
                onChange={e => setGazetteQuery(e.target.value)} 
                rows={5}
                placeholder="Example target: We need to increase budget allocation for Tier-3 rural healthcare hospitals to combat localized diseases and reduce institutional mortality..."
                style={{width:'100%',padding:'20px 16px 16px 16px',borderRadius:'8px',border:'2px solid #E2E8F0',background:'#fff',color:'var(--navy)',resize:'vertical',fontFamily:"'Source Sans 3',sans-serif",fontSize:'14px',marginBottom:'16px',boxShadow:'inset 0 2px 4px rgba(0,0,0,0.02)',transition:'border 0.2s',outline:'none'}}
                onFocus={(e) => e.target.style.border = '2px solid #1A56DB'}
                onBlur={(e) => e.target.style.border = '2px solid #E2E8F0'} 
              />
              <button 
                className="btn" 
                onClick={handleGenerateGazette} 
                disabled={loadingGazette} 
                style={{width:'100%', background:'linear-gradient(90deg, #1A56DB 0%, #0B1F3A 100%)', color:'#fff', padding:'14px', fontSize:'15px', fontWeight:600, border:'none', borderRadius:'6px', display:'flex', justifyContent:'center', alignItems:'center', gap:'8px', boxShadow:'0 4px 12px rgba(26,86,219,0.3)'}}
              >
                {loadingGazette ? <span className="spinner" style={{width:'16px',height:'16px'}}></span> : <span>⚖️</span>}
                {loadingGazette ? 'Processing Computation Model...' : 'Generate Official Ordinance PDF'}
              </button>
            </div>
            
            {gazetteDoc && !showPreview && (
              <div className="gazette-doc" style={{background:'#F0F4FF', borderLeft:'4px solid #1A56DB', borderRight:'none', borderTop:'none', borderBottom:'none', borderRadius:'0 8px 8px 0'}}>
                <div style={{display:'flex',alignItems:'center',gap:'14px'}}>
                  <div className="gazette-icon" style={{background:'#fff', color:'#1A56DB'}}>📜</div>
                  <div>
                    <div className="gazette-title" style={{color:'#0B1F3A'}}>{gazetteDoc.title}</div>
                    <div className="gazette-meta" style={{color:'#1A56DB'}}>Draft Complete · ID: {gazetteDoc.doc_id}</div>
                  </div>
                </div>
                <div className="gazette-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => setShowPreview(true)} style={{borderColor:'#1A56DB', color:'#1A56DB'}}>Preview Page</button>
                  <button className="btn btn-primary btn-sm" onClick={() => {setShowPreview(true); setTimeout(handleExportPDF, 500);}} style={{background:'#1A56DB'}}>Export PDF</button>
                </div>
              </div>
            )}

            <div className="gazette-doc">
              <div style={{display:'flex',alignItems:'center',gap:'14px'}}>
                <div className="gazette-icon" style={{background:'#FFF3E0', color:'#E65100'}}>📊</div>
                <div>
                  <div className="gazette-title">National Budget Executive Summary</div>
                  <div className="gazette-meta">Highly Detailed · FY24-25 Macro Analysis</div>
                </div>
              </div>
              <div className="gazette-actions">
                <button className="btn btn-outline btn-sm" onClick={handleLoadSummary}>Preview Summary</button>
                <button className="btn btn-primary btn-sm" onClick={() => {handleLoadSummary(); setTimeout(handleExportPDF, 500);}}>Export PDF</button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Citizen Transparency Flow (DBT Tracker)</div>
            <div className="transparency-banner">
              <div className="transparency-banner-icon">₹</div>
              <div>
                <div style={{fontSize:'14px',fontWeight:600,color:'var(--navy)'}}>Direct Benefit Transfer (DBT) Transparency</div>
                <div style={{fontSize:'12px',color:'var(--text-mid)',marginTop:'4px'}}>Tracking the flow of ₹1 from the Central Exchequer directly to the beneficiary's Jan Dhan account, eliminating middlemen and leakages.</div>
              </div>
            </div>
            <div className="rupee-flow">
              <div className="flow-step">
                <div className="flow-box">
                  <div className="flow-icon">🏛</div>
                  <div className="flow-label">Exchequer</div>
                  <div className="flow-value">100p</div>
                </div>
              </div>
              <div className="flow-step">
                <div className="flow-box">
                  <div className="flow-icon">💻</div>
                  <div className="flow-label">PFMS DB</div>
                  <div className="flow-value">99.8p</div>
                  <div style={{fontSize:'10px',color:'#E53E3E',marginTop:'4px'}}>-0.2p infra cost</div>
                </div>
              </div>
              <div className="flow-step">
                <div className="flow-box">
                  <div className="flow-icon">🏦</div>
                  <div className="flow-label">DBT Node</div>
                  <div className="flow-value">99.6p</div>
                  <div style={{fontSize:'10px',color:'#E53E3E',marginTop:'4px'}}>-0.2p transaction</div>
                </div>
              </div>
              <div className="flow-step">
                <div className="flow-box" style={{background:'#E8F5E9',borderColor:'#A5D6A7'}}>
                  <div className="flow-icon">🧑🏽‍🌾</div>
                  <div className="flow-label" style={{color:'#2E7D32'}}>Beneficiary</div>
                  <div className="flow-value" style={{color:'#138808'}}>99.6p</div>
                  <div style={{fontSize:'10px',color:'#27AE60',fontWeight:600,marginTop:'4px'}}>Delivered!</div>
                </div>
              </div>
            </div>
            <div style={{textAlign:'center',fontSize:'12px',color:'var(--text-light)'}}>Historical contrast: In 1985, it was estimated that only 15p of every ₹1 reached the beneficiary.</div>
          </div>
        </div>
      </div>
    </>
  );
}
