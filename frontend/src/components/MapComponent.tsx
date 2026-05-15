import React, { useState, useCallback, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, DirectionsRenderer } from '@react-google-maps/api';
import { Loader2, AlertTriangle } from 'lucide-react';

const mapContainerStyle = {
  width: '100%',
  height: '100%'
};

const center = {
  lat: 12.9716,
  lng: 77.5946
};

// Map options for professional healthcare style
const options = {
  styles: [
    { "elementType": "geometry", "stylers": [{ "color": "#212121" }] },
    { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
    { "elementType": "labels.text.fill", "stylers": [{ "color": "#757575" }] },
    { "elementType": "labels.text.stroke", "stylers": [{ "color": "#212121" }] },
    { "featureType": "administrative", "elementType": "geometry", "stylers": [{ "color": "#757575" }] },
    { "featureType": "road", "elementType": "geometry.fill", "stylers": [{ "color": "#2c2c2c" }] },
    { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#000000" }] }
  ],
  disableDefaultUI: true,
  zoomControl: true,
  mapId: "DEMO_MAP_ID" // Added a demo Map ID to help with Advanced Marker compatibility
};

interface MapComponentProps {
  userLocation?: { lat: number; lng: number };
  ambulances?: Array<{ id: string; lat: number; lng: number; status: string }>;
  destination?: { lat: number; lng: number };
}

const MapComponent: React.FC<MapComponentProps> = ({ userLocation, ambulances, destination }) => {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  
  // Use map variable to avoid unused error
  useEffect(() => {
    if (map) {
      console.log("Map initialized");
    }
  }, [map]);

  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Calculate route when user and destination are provided
  useEffect(() => {
    if (isLoaded && userLocation && destination) {
      const directionsService = new google.maps.DirectionsService();
      directionsService.route(
        {
          origin: userLocation,
          destination: destination,
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === google.maps.DirectionsStatus.OK) {
            setDirections(result);
          } else {
            console.error(`error fetching directions ${result}`);
          }
        }
      );
    }
  }, [isLoaded, userLocation, destination]);

  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-900 rounded-2xl border border-red-500/20 p-6 text-center">
        <AlertTriangle className="text-red-500 w-12 h-12 mb-4" />
        <h3 className="text-white font-bold text-lg">Map Load Error</h3>
        <p className="text-slate-400 text-sm mt-2">Could not connect to Google Maps API. Please check your API key.</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-900 rounded-2xl border border-slate-800">
        <Loader2 className="text-red-500 w-12 h-12 animate-spin mb-4" />
        <p className="text-slate-400 text-sm font-medium">Initializing Satellite Network...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={userLocation || center}
        zoom={13}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={options}
      >
        {/* User Location Marker */}
        {userLocation && (
          <MarkerF
            position={userLocation}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: "#3B82F6",
              fillOpacity: 1,
              strokeWeight: 2,
              strokeColor: "#FFFFFF",
            }}
            title="Your Location"
          />
        )}

        {/* Ambulance Markers */}
        {ambulances?.map((amb) => (
          <MarkerF
            key={amb.id}
            position={{ lat: amb.lat, lng: amb.lng }}
            icon={{
              url: 'https://cdn-icons-png.flaticon.com/512/1032/1032989.png',
              scaledSize: new google.maps.Size(40, 40),
            }}
            title={`Ambulance ${amb.id}`}
          />
        ))}

        {/* Route Directions */}
        {directions && (
          <DirectionsRenderer
            directions={directions}
            options={{
              polylineOptions: {
                strokeColor: "#DC2626",
                strokeOpacity: 0.8,
                strokeWeight: 6,
              },
              suppressMarkers: true
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
};

export default React.memo(MapComponent);
