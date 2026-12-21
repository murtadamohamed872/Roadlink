
"use client";

import { useEffect, useRef, useState } from "react";

export default function LocationMap({
  onSelect,
}: {
  onSelect: (location: { lat: number; lng: number }) => void;
}) {
  const mapElement = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const callbackRef = useRef(onSelect);
  const [coordinates, setCoordinates] = useState("");

  callbackRef.current = onSelect;

  useEffect(() => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    css.id = "leaflet-css";
    if (!document.getElementById("leaflet-css")) {
      document.head.appendChild(css);
    }

    const initialize = () => {
      const L = (window as any).L;
      if (!L || !mapElement.current || mapRef.current) return;

      const map = L.map(mapElement.current).setView([39, -96], 4);
      mapRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      const placeMarker = (latlng: any) => {
        if (markerRef.current) {
          markerRef.current.setLatLng(latlng);
        } else {
          markerRef.current = L.marker(latlng, {
            draggable: true,
          }).addTo(map);

          markerRef.current.on("dragend", () => {
            const p = markerRef.current.getLatLng();
            update(p.lat, p.lng);
          });
        }

        update(latlng.lat, latlng.lng);
      };

      const update = (lat: number, lng: number) => {
        setCoordinates(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
        callbackRef.current({ lat, lng });
      };

      map.on("click", (e: any) => placeMarker(e.latlng));

      (map as any).placeMarker = placeMarker;
    };

    if ((window as any).L) {
      initialize();
    } else {
      let script = document.getElementById("leaflet-js") as HTMLScriptElement;

      if (!script) {
        script = document.createElement("script");
        script.id = "leaflet-js";
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.onload = initialize;
        document.body.appendChild(script);
      } else {
        script.addEventListener("load", initialize);
      }
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  function locateMe() {
    if (!navigator.geolocation) {
      alert("Location is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const map = mapRef.current;

        if (map) {
          map.setView([lat, lng], 16);
          map.placeMarker({ lat, lng });
        }
      },
      () => alert("Please allow location access and try again."),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={locateMe}
        className="w-full rounded-lg bg-yellow-400 p-3 font-bold text-black"
      >
        📍 Use My Current Location
      </button>

      <div
        ref={mapElement}
        style={{
          height: "350px",
          width: "100%",
          borderRadius: "14px",
          zIndex: 1,
        }}
      />

      <p className="text-sm text-slate-300">
        {coordinates
          ? `Selected location: ${coordinates}`
          : "Tap the map or use your current location to select a position."}
      </p>
    </div>
  );
}
