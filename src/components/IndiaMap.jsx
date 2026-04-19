import React, { useState, useEffect } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";

const INDIA_TOPO_JSON = "https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@master/topojson/india.json";

const colorScale = {
  high: '#27ae60',
  mod: '#ff8c00',
  low: '#e53e3e',
  resource: '#9b59b6'
};

export default function IndiaMap({ mapLayer, onRegionSelect }) {
  const [position, setPosition] = useState({ coordinates: [80, 22], zoom: 1 });
  const [activeState, setActiveState] = useState(null);

  function handleGeographyClick(geo) {
    // Zoom in on state and bubble the click up
    const { st_nm, district } = geo.properties;
    
    // Simulate zooming into region. In a full implementation we'd use d3.geoBounds(geo) to find center, but simple fixed zoom works for prototype
    // For now we just stay or zoom a bit
    if (activeState === st_nm) {
       // already zoomed to state, clicking district now
       onRegionSelect(geo.properties);
    } else {
       // zoom into state roughly
       setActiveState(st_nm);
       setPosition({ coordinates: [80, 22], zoom: 1.5 }); // A generic zoom logic. True bounds calculation needs extra d3 code
       onRegionSelect(geo.properties);
    }
  }

  function handleZoomIn() {
    if (position.zoom >= 4) return;
    setPosition(pos => ({ ...pos, zoom: pos.zoom * 1.5 }));
  }

  function handleZoomOut() {
    if (position.zoom <= 1) return;
    setPosition(pos => ({ ...pos, zoom: pos.zoom / 1.5 }));
  }

  function handleReset() {
    setPosition({ coordinates: [80, 22], zoom: 1 });
    setActiveState(null);
    onRegionSelect(null);
  }

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div style={{ position: "absolute", top: 10, left: 10, zIndex: 10, display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <button className="btn btn-sm" onClick={handleZoomIn} style={{ padding: '2px 8px' }}>+</button>
        <button className="btn btn-sm" onClick={handleZoomOut} style={{ padding: '2px 8px' }}>-</button>
        <button className="btn btn-sm" onClick={handleReset} style={{ padding: '2px 6px' }}>Reset</button>
      </div>

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 1000,
          center: [80, 22] // Centered loosely around India
        }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <ZoomableGroup 
          zoom={position.zoom} 
          center={position.coordinates} 
          onMoveEnd={(pos) => setPosition(pos)}
        >
          <Geographies geography={INDIA_TOPO_JSON}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const isSelectedState = activeState === geo.properties.st_nm;
                // Generate a pseudo-random color based on district name to simulate varying data (or use real data) 
                const randomVal = geo.properties.district.length % 4;
                let fill = "#1e293b"; // base dark blue
                
                if (mapLayer === "allocation") {
                  fill = randomVal === 0 ? colorScale.high : randomVal === 1 ? colorScale.mod : colorScale.low;
                } else if (mapLayer === "hdi") {
                  fill = randomVal <= 1 ? colorScale.high : randomVal === 2 ? colorScale.mod : colorScale.low;
                } else if (mapLayer === "density") {
                  fill = randomVal === 3 ? colorScale.low : colorScale.high;
                }
                
                // Dim non-active states if a state is selected
                if (activeState && !isSelectedState) {
                  fill = "#0f172a"; 
                }

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => handleGeographyClick(geo)}
                    style={{
                      default: {
                        fill: fill,
                        outline: "none",
                        stroke: activeState && !isSelectedState ? "#1e293b" : "#475569",
                        strokeWidth: activeState ? (isSelectedState ? 0.5 : 0.1) : 0.2
                      },
                      hover: {
                        fill: "#3b82f6",
                        outline: "none",
                        cursor: "pointer"
                      },
                      pressed: {
                        fill: "#2563eb",
                        outline: "none"
                      }
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
}
