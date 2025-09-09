import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './fixLeaflet.js';
import ChangeView from './ChangeView';

const Map = ({dataLat, dataLng}) => {
  // console.log("Map dataLat:", dataLat, "dataLng:", dataLng);

  if (!dataLat || !dataLng) {
    return (
      <p>Loading map...</p>
    );
  }

  return (
    <MapContainer
      center={[dataLat, dataLng]}
      zoom={13}
      style={{ height: '100%', width: '100%', position: 'absolute', top: 0, left: 0 }}
      scrollWheelZoom={true}
    >
      <ChangeView center={[dataLat, dataLng]} zoom={13} />
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
      />
      <Marker position={[dataLat, dataLng]}>
        <Popup>Dublin City Center</Popup>
      </Marker>
    </MapContainer>
  );
}

export default Map;