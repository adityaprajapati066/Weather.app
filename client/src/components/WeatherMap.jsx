import { MapContainer, TileLayer, useMapEvents, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useState } from "react";

function LocationMarker({ onMapClick }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;

      setPosition([lat, lng]);

      onMapClick(lat, lng);
    },
  });

  return position ? (
    <Marker position={position}>
      <Popup>Selected Location</Popup>
    </Marker>
  ) : null;
}

function WeatherMap({ onMapClick }) {
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  return (
    <MapContainer
      center={[23.0225, 72.5714]}
      zoom={6}
      style={{
        height: "400px",
        width: "70%",
        margin: "30px auto",
        borderRadius: "12px",
      }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <TileLayer
        url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
        opacity={0.6}
      />

      <LocationMarker onMapClick={onMapClick} />
    </MapContainer>
  );
}

export default WeatherMap;