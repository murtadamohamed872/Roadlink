
"use client";

import { useEffect, useRef, useState } from "react";

type Position = {
  lat: number;
  lon: number;
};

export default function LocationMap() {
  const [position, setPosition] = useState<Position | null>(null);
  const [status, setStatus] = useState(
    "Map ready. Tap Find My Current Location."
  );
  const [loading, setLoading] = useState(false);
  const [tracking, setTracking] = useState(false);

  const watchId = useRef<number | null>(null);

  const defaultLat = 41.8781;
  const defaultLon = -87.6298;

  const lat = position?.lat ?? defaultLat;
  const lon = position?.lon ?? defaultLon;
  const delta = position ? 0.025 : 0.08;

  const bbox = [
    lon - delta,
    lat - delta,
    lon + delta,
    lat + delta,
  ].join(",");

  const mapUrl =
    `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}` +
    `&layer=mapnik` +
    (position ? `&marker=${lat},${lon}` : "");

  function stopTracking() {
    if (watchId.current !== null) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }

    setTracking(false);
    setLoading(false);
    setStatus("Live location tracking stopped.");
  }

  function findLocation() {
    if (!window.isSecureContext) {
      setStatus("Please open ROADLINK using HTTPS.");
      return;
    }

    if (!navigator.geolocation) {
      setStatus("Your browser does not support GPS.");
      return;
    }

    setLoading(true);
    setStatus("Requesting your location...");

    watchId.current = navigator.geolocation.watchPosition(
      (result) => {
        setPosition({
          lat: result.coords.latitude,
          lon: result.coords.longitude,
        });

        setLoading(false);
        setTracking(true);
        setStatus("ROADLINK LIVE LOCATION: Your location is updating.");
      },
      (error) => {
        setLoading(false);

        if (error.code === 1) {
          setStatus(
            "Location denied. Allow location access in Safari settings."
          );
        } else if (error.code === 2) {
          setStatus(
            "Location unavailable. Check Location Services on your iPhone."
          );
        } else if (error.code === 3) {
          setStatus(
            "GPS timed out. Try again or check your location settings."
          );
        } else {
          setStatus("Unable to access GPS. Please try again.");
        }

        if (watchId.current !== null) {
          navigator.geolocation.clearWatch(watchId.current);
          watchId.current = null;
        }

        setTracking(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 5000,
      }
    );
  }

  useEffect(() => {
    return () => {
      if (watchId.current !== null) {
        navigator.geolocation.clearWatch(watchId.current);
      }
    };
  }, []);

  return (
    <section
      style={{
        width: "100%",
        padding: "12px",
        boxSizing: "border-box",
      }}
    >
      <h2>ROADLINK LIVE LOCATION</h2>

      <button
        onClick={tracking ? stopTracking : findLocation}
        disabled={loading}
        style={{
          padding: "14px 22px",
          background: "#111",
          color: "#fff",
          border: "1px solid #d4af37",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        {loading
          ? "Finding Location..."
          : tracking
          ? "Stop Live Location"
          : "Find My Current Location"}
      </button>

      <p role="status" aria-live="polite">{status}</p>

      {position && (
        <p>
          Latitude: {position.lat.toFixed(6)}
          <br />
          Longitude: {position.lon.toFixed(6)}
        </p>
      )}

      {!position && (
        <p>Map preview centered on Chicago. Your real location is not loaded yet.</p>
      )}

      <iframe
        key={mapUrl}
        title="ROADLINK Live Location Map"
        src={mapUrl}
        width="100%"
        height="400"
        style={{
          border: "1px solid #cccccc",
          borderRadius: "12px",
          display: "block",
        }}
        loading="lazy"
      />
    </section>
  );
}
