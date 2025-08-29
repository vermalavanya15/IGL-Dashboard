import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'

export default function MapView({ onMapReady, onCountsUpdate }) {
  const mapDivRef = useRef(null)
  const mapRef = useRef(null)
  const heatmapLayerRef = useRef(null)

  const [opacity, setOpacity] = useState(0.4)

  // counts
  const countsRef = useRef({
    customers: 0,
    steelPipes: 0,
    mdpeValves: 0,
    steelValves: 0
  })

  useEffect(() => {
    // init map once
    if (mapRef.current) return

    const map = L.map(mapDivRef.current).setView([28.6139, 77.2090], 11)
    mapRef.current = map
    onMapReady?.(map)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '© OpenStreetMap'
    }).addTo(map)

    // Heatmap image overlay
    const heatmapBounds = [
      [28.40, 76.90], // SW
      [28.90, 77.40]  // NE
    ]
    const heatmapLayer = L.imageOverlay('/Image.PNG', heatmapBounds, { opacity })
    heatmapLayer.addTo(map)
    heatmapLayerRef.current = heatmapLayer

    // Layers
    const steelPipelines = L.geoJSON(null, {
      style: { color: 'blue', weight: 2, opacity: 0.8 }
    })

    const mdpeValves = L.geoJSON(null, {
      pointToLayer: (_feature, latlng) => L.circleMarker(latlng, {
        radius: 2, fillColor: 'red', color: 'black', weight: 1, opacity: 1, fillOpacity: 0.8
      })
    }).addTo(map)

    const steelValves = L.geoJSON(null, {
      pointToLayer: (_feature, latlng) => L.circleMarker(latlng, {
        radius: 2, fillColor: 'orange', color: 'black', weight: 1, opacity: 1, fillOpacity: 0.8
      })
    })

    // Fetch data
    fetch('/STEEL_NETWORK.json')
      .then(r => r.json())
      .then(data => {
        steelPipelines.addData(data)
        countsRef.current.steelPipes = data.features?.length || 0
        onCountsUpdate?.({ ...countsRef.current })
      })

    fetch('/MDPE_VALVE.geojson')
      .then(r => r.json())
      .then(data => {
        mdpeValves.addData(data)
        countsRef.current.mdpeValves = data.features?.length || 0
        onCountsUpdate?.({ ...countsRef.current })
      })

    fetch('/STEEL_VALVE.geojson')
      .then(r => r.json())
      .then(data => {
        steelValves.addData(data)
        countsRef.current.steelValves = data.features?.length || 0
        onCountsUpdate?.({ ...countsRef.current })
      })

    // Optional customers (if you have it)
    fetch('/CUSTOMERS.geojson')
      .then(r => r.json())
      .then(data => {
        countsRef.current.customers = data.features?.length || 0
        onCountsUpdate?.({ ...countsRef.current })
      })
      .catch(() => { /* ignore if missing */ })

    // Layer controls
    const overlayMaps = {
      'Heatmap': heatmapLayer,
      'Steel Pipelines': steelPipelines,
      'MDPE Valves': mdpeValves,
      'Steel Valves': steelValves
    }
    L.control.layers({}, overlayMaps, { collapsed: false }).addTo(map)

    // keep map nice when container size changes (tabbing)
    setTimeout(() => map.invalidateSize(), 250)
  }, [onMapReady, onCountsUpdate])

  // update heatmap opacity when slider moves
  useEffect(() => {
    if (heatmapLayerRef.current) {
      heatmapLayerRef.current.setOpacity(opacity)
    }
  }, [opacity])

  return (
    <section id="map-section" style={{ position: 'relative' }}>
      <div id="leafletMap" ref={mapDivRef} style={{ height: '70vh', width: '100%', borderRadius: 10 }} />
      <div id="opacity-control" style={opacityBoxStyle}>
        Heatmap Opacity:&nbsp;
        <input
          type="range"
          min="0" max="1" step="0.1"
          value={opacity}
          onChange={(e)=> setOpacity(parseFloat(e.target.value))}
        />
      </div>
    </section>
  )
}

const opacityBoxStyle = {
  position: 'absolute',
  top: 80,
  left: 20,
  background: 'white',
  padding: '8px 12px',
  borderRadius: 6,
  boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
  fontSize: 14,
  zIndex: 1000
}
