import React, { useState, useEffect } from 'react';
import { GoogleMap, Marker, Polyline } from '@react-google-maps/api';

const MapContainer = () => {
  const [path, setPath] = useState<google.maps.LatLngLiteral[]>([
    { lat: 37.7749, lng: -122.4194 }, // San Francisco, CA (Initial position)
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate movement
      const newPosition = {
        lat: path[path.length - 1].lat + 0.01,
        lng: path[path.length - 1].lng + 0.01,
      };

      setPath((prevPath) => [...prevPath, newPosition]);
    }, 1000);

    return () => clearInterval(interval);
  }, [path]);

  const mapStyles = {
    height: '400px',
    width: '100%',
  };

  return (
    <GoogleMap
      mapContainerStyle={mapStyles}
      center={path[path.length - 1]}
      zoom={14}
    >
      <Marker position={path[path.length - 1]} />

      <Polyline
        path={path}
        options={{
          strokeColor: '#FF0000',
          strokeOpacity: 1,
          strokeWeight: 2,
        }}
      />
    </GoogleMap>
  );
};

export default MapContainer;
