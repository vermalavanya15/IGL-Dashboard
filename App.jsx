import React, { useRef, useState, useEffect } from 'react'
import MapView from "./MapView"
import Marketing from "./Marketing";
import NewConnections from "./NewConnections";
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('heatmap')
  const [counts, setCounts] = useState({
    customers: 0,
    steelPipes: 0,
    mdpeValves: 0,
    steelValves: 0
  })

  const mapRef = useRef(null)

  // when switching back to Heatmap, fix Leaflet size
  useEffect(() => {
    if (activeTab === 'heatmap' && mapRef.current) {
      setTimeout(() => mapRef.current.invalidateSize(), 200)
    }
  }, [activeTab])

  return (
    <div>
      <nav className="nav">
        <div className="logo">IGL Dashboard</div>
        <ul>
          <li><a href="#" onClick={(e)=>{e.preventDefault();setActiveTab('heatmap')}} className={activeTab==='heatmap'?'active':''}>Heatmap</a></li>
          <li><a href="#" onClick={(e)=>{e.preventDefault();setActiveTab('marketing')}} className={activeTab==='marketing'?'active':''}>Marketing</a></li>
          <li><a href="#" onClick={(e)=>{e.preventDefault();setActiveTab('new')}} className={activeTab==='new'?'active':''}>New Connections</a></li>
        </ul>
      </nav>

      {activeTab === 'heatmap' && (
        <section>
          <header className="page-header">
            <h1>Heatmap Dashboard</h1>
            <p>Visualizing customer density, pipeline reach, and growth opportunities</p>
          </header>

          <MapView
            onMapReady={(map)=>{ mapRef.current = map }}
            onCountsUpdate={(c)=> setCounts(c)}
          />

          <section id="stats">
            <div className="stats-box">
              <h3>IGL Coverage Summary</h3>
              <p><b>Steel Pipelines:</b> <span>{counts.steelPipes}</span></p>
              <p><b>MDPE Valves:</b> <span>{counts.mdpeValves}</span></p>
              <p><b>Steel Valves:</b> <span>{counts.steelValves}</span></p>
            </div>
          </section>
        </section>
      )}

      {activeTab === 'marketing' && <Marketing />}
      {activeTab === 'new' && <NewConnections />}

    </div>
  )
}
