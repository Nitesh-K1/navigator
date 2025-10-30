import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import { useGPS } from '../../hooks/useGPS';
import PathEditor from './PathEditor';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});
interface CustomPath {
  coords: [number, number][];
  color?: string;
  verified: boolean;
}
const MapView: React.FC = () => {
  const { location, error, loading } = useGPS();
  const [customPaths, setCustomPaths] = useState<CustomPath[]>([]);
  const [center, setCenter] = useState<[number, number]>([51.505, -0.09]);
  const [zoom] = useState(13);

  useEffect(() => {
    if (location) {
      setCenter([location.lat, location.lng]);
    }
  }, [location]);

  useEffect(() => {
    axios.get('http://localhost:3001/paths')
      .then(response => setCustomPaths(response.data))
      .catch(console.error);
  }, []);

  if (loading) return <div className="flex items-center justify-center h-screen text-gray-600">Detecting location...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  const MapEvents = () => {
    useMapEvents({
      click: (e) => console.log('Map clicked at:', e.latlng),
    });
    return null;
  };

  return (
    <div className="h-full relative">
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {customPaths.map((path, idx) => (
          <Polyline
            key={idx}
            positions={path.coords}
            color={path.verified ? 'green' : 'blue'}
            weight={4}
            opacity={0.8}
          />
        ))}
        {location && <Marker position={[location.lat, location.lng]} />}
        <MapEvents />
      </MapContainer>
      <PathEditor onSave={(newPath) => {
        setCustomPaths([...customPaths, newPath]);
        axios.post('http://localhost:3001/paths', newPath).catch(console.error);
      }} />
    </div>
  );
};

export default MapView;