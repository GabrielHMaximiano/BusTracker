import { useMemo, useState } from 'react'
import { GoogleMap, MarkerF, useJsApiLoader } from '@react-google-maps/api'
import './App.css'
import {
  GOOGLE_MAPS_API_KEY,
  MAP_LIBRARIES,
  MARINGA_CENTER,
} from './lib/googleMapsConfig'
import { maringaDarkMapStyle } from './lib/maringaMapStyle'
import { useSimulatedBuses } from './hooks/useSimulatedBuses'

const mapContainerStyle = {
  width: '100%',
  height: '100%',
}

function App() {
  const [trafficEnabled, setTrafficEnabled] = useState(true)
  const [transitEnabled, setTransitEnabled] = useState(true)

  const buses = useSimulatedBuses(transitEnabled)

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    libraries: MAP_LIBRARIES,
  })

  const mapOptions = useMemo(
    () => ({
      disableDefaultUI: true,
      zoomControl: true,
      styles: maringaDarkMapStyle,
    }),
    [],
  )

  const onlineText = transitEnabled ? 'Online' : 'Pausado'

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">🚌</div>
          <div>
            <h1>BusTracker</h1>
            <p>Maringá, PR</p>
          </div>
          <span className={`status-pill ${transitEnabled ? 'on' : 'off'}`}>
            {onlineText}
          </span>
        </div>

        <div className="section-title">CAMADAS DO MAPA</div>

        <div className="toggle-card">
          <div>
            <h2>Trânsito em Tempo Real</h2>
            <p>{trafficEnabled ? 'Ativo' : 'Inativo'}</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={trafficEnabled}
              onChange={() => setTrafficEnabled((prev) => !prev)}
            />
            <span className="slider" />
          </label>
        </div>

        <div className="toggle-card">
          <div>
            <h2>Transporte Público</h2>
            <p>{transitEnabled ? 'Ativo' : 'Inativo'}</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={transitEnabled}
              onChange={() => setTransitEnabled((prev) => !prev)}
            />
            <span className="slider" />
          </label>
        </div>

        <div className="info-card">
          Ative as camadas acima para visualizar trânsito e transporte público.
          Os ônibus em tempo real estão em modo simulado nesta versão.
        </div>
      </aside>

      <main className="map-wrapper">
        {!isLoaded ? (
          <div className="loading">Carregando mapa...</div>
        ) : (
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={MARINGA_CENTER}
            zoom={13}
            options={mapOptions}
          >
            {transitEnabled &&
              buses.map((bus) => (
                <MarkerF
                  key={bus.id}
                  position={{ lat: bus.lat, lng: bus.lng }}
                  title={`${bus.id} • ${bus.line}`}
                  icon={{
                    path: window.google.maps.SymbolPath.CIRCLE,
                    scale: 8,
                    fillColor: bus.color,
                    fillOpacity: 1,
                    strokeColor: '#ffffff',
                    strokeWeight: 2,
                  }}
                />
              ))}
          </GoogleMap>
        )}
      </main>
    </div>
  )
}

export default App
