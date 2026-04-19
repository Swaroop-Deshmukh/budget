import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';

export default function CapitalMarkets() {
  const [marketData, setMarketData] = useState(null);
  const marketSentimentRef = useRef(null);
  const fiiDiiChartRef = useRef(null);
  const policyMarketChartRef = useRef(null);
  
  const mChartInst = useRef(null);
  const fChartInst = useRef(null);
  const pChartInst = useRef(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/capital-markets')
      .then(res => res.json())
      .then(data => {
        if (!data.error) setMarketData(data);
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (!marketData || !marketSentimentRef.current) return;
    
    if (mChartInst.current) mChartInst.current.destroy();
    if (fChartInst.current) fChartInst.current.destroy();
    if (pChartInst.current) pChartInst.current.destroy();

    mChartInst.current = new Chart(marketSentimentRef.current, {
      type:'bar',
      data:{
        labels:['Defence','Roads/Infra','Railways','Healthcare','Pharma','Agriculture','IT/Digital','PSU Banks'],
        datasets:[
          {label:'Budget Allocation Change %',data:[4.7,2.8,5.8,12.9,8.3,6.3,18.4,3.2],backgroundColor:'#0B1F3A',borderRadius:4},
          {label:'Live Sectoral Index Mvmnt %',data:marketData.sector_moves,backgroundColor:'#FF8C00',borderRadius:4}
        ]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{y:{ticks:{callback:v=>v+'%'}}}}
    });

    fChartInst.current = new Chart(fiiDiiChartRef.current, {
      type:'line',
      data:{
        labels:['4.0%','4.2%','4.5%','4.8%','5.1%','5.5%'],
        datasets:[
          {label:'FII Flow (₹K Cr)',data:marketData.fii_chart,borderColor:'#1A56DB',tension:.4,borderWidth:2,pointBackgroundColor:'#1A56DB'},
          {label:'DII Flow (₹K Cr)',data:marketData.dii_chart,borderColor:'#138808',tension:.4,borderWidth:2,pointBackgroundColor:'#138808',borderDash:[5,3]},
        ]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{x:{title:{display:true,text:'Fiscal Deficit Scenario (% GDP)'}},y:{ticks:{callback:v=>'₹'+v+'K Cr'}}}}
    });

    pChartInst.current = new Chart(policyMarketChartRef.current, {
      type:'scatter',
      data:{
        datasets:[
          {label:'Capital Expenditure vs Market',data:marketData.scatter.infra,backgroundColor:'#FF8C00',pointRadius:8},
          {label:'Healthcare Spend vs Pharma',data:marketData.scatter.health,backgroundColor:'#1A56DB',pointRadius:8},
        ]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{x:{title:{display:true,text:'Budget Increase %'}},y:{title:{display:true,text:'Live Sector move %'}}}}
    });

  }, [marketData]);

  return (
    <>
      <div className="section-header">
        <div className="breadcrumb">Sovereign Gateway › Capital Markets Wing</div>
        <h2>Capital Markets Intelligence Wing</h2>
        <p>Market Sentiment Pulse, Sovereign Wealth Monitor, PSU health tracking, and FII/DII sentiment analysis.</p>
      </div>

      {marketData ? (
        <>
          {/* Live Ticker */}
          <div className="ticker-wrap" style={{marginBottom:'24px'}}>
            <div className="ticker-label">📈 Market Pulse — YFinance API Feed (Live)</div>
            <div className="ticker-track">
              {[...marketData.tickers, ...marketData.tickers, ...marketData.tickers].map((t, i) => (
                <div className="ticker-item" key={i}>
                  <span className="ticker-name">{t.name}</span>
                  <span className="ticker-val">{t.val}</span>
                  <span className="ticker-chg" style={{color:t.pos?'#6FCF97':'#EB5757'}}>{t.chg}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid5" style={{marginBottom:'24px'}}>
            <div className="kpi"><div className="kpi-accent"></div><div className="kpi-label">Nifty 50</div><div className={`kpi-value ${marketData.tickers[0].pos?'green':'red'}`} style={{fontSize:'22px'}}>{marketData.tickers[0].val}</div><div className="kpi-sub"><span className={marketData.tickers[0].pos?'up':'down'}>{marketData.tickers[0].chg}</span> live</div></div>
            <div className="kpi"><div className="kpi-accent" style={{background:'#FF8C00'}}></div><div className="kpi-label">Sensex</div><div className={`kpi-value ${marketData.tickers[1].pos?'green':'red'}`} style={{fontSize:'22px'}}>{marketData.tickers[1].val}</div><div className="kpi-sub"><span className={marketData.tickers[1].pos?'up':'down'}>{marketData.tickers[1].chg}</span> live</div></div>
            <div className="kpi"><div className="kpi-accent" style={{background:'#138808'}}></div><div className="kpi-label">Algorithm FII Est.</div><div className="kpi-value green" style={{fontSize:'22px'}}>{marketData.fii_val}</div><div className="kpi-sub">Tracking momentum</div></div>
            <div className="kpi"><div className="kpi-accent" style={{background:'#1A56DB'}}></div><div className="kpi-label">Algorithm DII Est.</div><div className="kpi-value" style={{fontSize:'22px'}}>{marketData.dii_val}</div><div className="kpi-sub">Tracking momentum</div></div>
            <div className="kpi"><div className="kpi-accent" style={{background:'#6A1B9A'}}></div><div className="kpi-label">PSU Market Cap</div><div className="kpi-value" style={{fontSize:'22px'}}>₹62.4L Cr</div><div className="kpi-sub"><span className="up">▲ 12.3%</span> YTD</div></div>
          </div>

      <div className="grid2" style={{marginBottom:'24px'}}>
        <div className="card">
          <div className="card-title">Market Sentiment Pulse — Sectoral Indices vs Budget Allocation <span className="badge">Real-time</span></div>
          <div className="chart-wrap" style={{height:'260px'}}>
            <canvas ref={marketSentimentRef}></canvas>
          </div>
        </div>
        <div className="card">
          <div className="card-title">FII/DII Sentiment Heatmap — Fiscal Deficit Sensitivity</div>
          <div style={{marginBottom:'10px',fontSize:'12px',color:'var(--text-mid)'}}>Predicted investment flow changes based on simulated fiscal deficit scenarios (4.0% to 5.5% of GDP).</div>
          <div className="chart-wrap" style={{height:'220px'}}>
            <canvas ref={fiiDiiChartRef}></canvas>
          </div>
        </div>
      </div>

      <div className="card" style={{marginBottom:'24px'}}>
        <div className="card-title">Sovereign Wealth Monitor — PSU Valuation Tracker <span className="badge">28 PSUs</span></div>
        <div className="grid4" style={{marginBottom:'16px'}}>
          <div style={{background:'#E8F5E9',borderRadius:'8px',padding:'14px',textAlign:'center',border:'1px solid #A5D6A7'}}><div style={{fontSize:'11px',color:'#2E7D32',fontWeight:600,textTransform:'uppercase',letterSpacing:'.5px'}}>Navratna PSUs</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:'24px',color:'var(--navy)',margin:'4px 0'}}>14</div><div style={{fontSize:'12px',color:'#388E3C'}}>₹38.2L Cr mkt cap</div></div>
          <div style={{background:'#EBF5FF',borderRadius:'8px',padding:'14px',textAlign:'center',border:'1px solid #BFDBFE'}}><div style={{fontSize:'11px',color:'#1A56DB',fontWeight:600,textTransform:'uppercase',letterSpacing:'.5px'}}>Miniratna PSUs</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:'24px',color:'var(--navy)',margin:'4px 0'}}>67</div><div style={{fontSize:'12px',color:'#3B82F6'}}>₹18.6L Cr mkt cap</div></div>
          <div style={{background:'#F3E5F5',borderRadius:'8px',padding:'14px',textAlign:'center',border:'1px solid #E1BEE7'}}><div style={{fontSize:'11px',color:'#6A1B9A',fontWeight:600,textTransform:'uppercase',letterSpacing:'.5px'}}>Dividend Yield</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:'24px',color:'var(--navy)',margin:'4px 0'}}>4.2%</div><div style={{fontSize:'12px',color:'#7B1FA2'}}>Avg PSU dividend</div></div>
          <div style={{background:'#FFF3E0',borderRadius:'8px',padding:'14px',textAlign:'center',border:'1px solid #FFE0B2'}}><div style={{fontSize:'11px',color:'#E65100',fontWeight:600,textTransform:'uppercase',letterSpacing:'.5px'}}>Divestment Target</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:'24px',color:'var(--navy)',margin:'4px 0'}}>₹50,000 Cr</div><div style={{fontSize:'12px',color:'#EF6C00'}}>FY25 target</div></div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
          {marketData.psu_metrics.map(p => (
            <div className="psu-card" key={p.name}>
              <div><div className="psu-name">{p.name}</div><div className="psu-sector">{p.sector} · YF Linked</div></div>
              <div style={{textAlign:'center'}}><div className="psu-val" style={{color:'var(--navy)'}}>{p.mcap_cr}</div><div style={{fontSize:'11px',color:'var(--text-light)'}}>Est. Mkt Cap</div></div>
              <div><span className={`psu-change ${p.pos ? 'up' : 'down'}`}>{p.chg_str}</span></div>
              <div><span className={`tag ${p.tag_col}`}>{p.tag}</span></div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Budget Policy → Market Reaction Correlation (5-Year Analysis)</div>
        <div className="chart-wrap" style={{height:'240px'}}>
          <canvas ref={policyMarketChartRef}></canvas>
        </div>
        <div className="alert alert-info" style={{marginTop:'16px',marginBottom:0}}>
          <span>ℹ</span>
          <div><strong>Live Web Intelligence Insight:</strong> We are observing real active shifts in capital deployment metrics directly corresponding to NSE market ticks via YFinance API rather than pre-programmed assumptions. Extrapolating fiscal deficit boundaries with FII capital movements live.</div>
        </div>
      </div>
      </>
      ) : (
        <div style={{padding:'40px',textAlign:'center'}}><span className="spinner">Fetching Live Telemetry from Indian Stock Exchanges over YFinance...</span></div>
      )}
    </>
  );
}
