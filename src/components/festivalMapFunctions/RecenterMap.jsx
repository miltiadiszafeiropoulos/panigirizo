import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

const greeceBounds = L.latLngBounds([34.8, 19.3], [41.8, 28.2]);

export function RecenterMap({ userPosition }) {
  const map = useMap();
  useEffect(() => {
    if (userPosition) {
      map.flyTo(userPosition, 12, { animate: true, duration: 1.5 });
    } else {
      map.fitBounds(greeceBounds, { padding: [50, 50] });
    }
  }, [userPosition, map]);
  return null;
}
