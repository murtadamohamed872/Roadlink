

"use client";

import { useState } from "react";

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

  function findLocation() {
    if (!window.isSecureContext) {
      setStatus("Please open ROADLINK using its secure HTTPS link.");
      return;
    }

    if (!navigator.geolocation) {
      setStatus("Your browser does not support location services.");
      return;
    }

    setLoading(true);
    setStatus("Finding your current location...");

    navigator.geolocation.getCurrentPosition(
      (result) => {
        const newPosition = {
          lat: result.coords.latitude,
          lon: result.coords.longitude,
        };

        setPosition(newPosition);
        setLoading(false);
        setStatus("Your current location is now displayed on the map.");
      },
      (error) => {
        setLoading(false);

        if (error.code === 1) {
          setStatus(
            "Location permission denied. Allow location access in iPhone Settings."
          );
        } else if (error.code === 2) {
          setStatus("Your location is currently unavailable. Try again.");
        } else if (error.code === 3) {
          setStatus("Location request timed out. Please try again.");
        } else {
          setStatus("Unable to find your location. Please try again.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  }

  return (
    <section
      style={{
        width: "100%",
        maxWidth: "100%",
        padding: "12px",
        boxSizing: "border-box",
      }}
    >
      <h2>ROADLINK LIVE LOCATION</h2>

      <button
        onClick={findLocation}
        disabled={loading}
        style={{
          padding: "14px 22px",
          background: "#111111",
          color: "#ffffff",
          border: "1px solid #d4af37",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: loading ? "wait" : "pointer",
          marginBottom: "12px",
        }}
      >
        {loading ? "Finding Location..." : "Find My Current Location"}
      </button>

      <p role="status" aria-live="polite">
        {status}
      </p>

      {position && (
        <p>
          Latitude: {position.lat.toFixed(6)}
          <br />
          Longitude: {position.lon.toFixed(6)}
        </p>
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
        allow="geolocation"
      />
    </section>
  );
}
