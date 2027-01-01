
"use client";

import { useState } from "react";
import Image from "next/image";

function LocationMap() {
  const [position, setPosition] = useState({
    lat: 41.8781,
    lon: -87.6298,
  });

  const [status, setStatus] = useState("");

  function findLocation() {
    if (!navigator.geolocation) {
      setStatus("Location is not supported by this browser.");
      return;
    }

    setStatus("Finding your location...");

    navigator.geolocation.getCurrentPosition(
      (result) => {
        setPosition({
          lat: result.coords.latitude,
          lon: result.coords.longitude,
        });
        setStatus("Your location was found.");
      },
      () => {
        setStatus("Please allow location access in Safari.");
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  }

  const delta = 0.025;

  const bbox = [
    position.lon - delta,
    position.lat - delta,
    position.lon + delta,
    position.lat + delta,
  ].join(",");

  const mapUrl =
    `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${position.lat},${position.lon}`;

  return (
    <section className="my-8 rounded-2xl border border-blue-500/40 bg-slate-900 p-5">
      <h2 className="mb-4 text-2xl font-bold text-blue-400">
        ROADLINK LIVE LOCATION
      </h2>

      <iframe
        title="ROADLINK Location Map"
        src={mapUrl}
        className="h-80 w-full rounded-xl border-0"
        loading="lazy"
        allowFullScreen
      />

      <button
        onClick={findLocation}
        className="mt-5 w-full rounded-xl bg-blue-500 p-4 font-bold text-white"
      >
        Find My Current Location
      </button>

      <p className="mt-3 text-center text-sm text-slate-300">
        {status || "Map ready. Find your current location."}
      </p>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white">
      <header className="mx-auto max-w-5xl text-center">
        <Image
        src="/public/17882A21-F627-401F-8C7C-C04FCBBB52ED.png"
          alt="ROADLINK Logo"
          width={700}
          height={400}
          priority
          className="mx-auto h-auto w-full max-w-md rounded-2xl"
        />

        <p className="mt-4 text-lg font-semibold text-blue-300">
          Your Road. Your Support.
        </p>
      </header>

      <div className="mx-auto max-w-5xl">
        <LocationMap />
      </div>

      <footer className="mt-12 text-center text-sm text-slate-500">
        ROADLINK © 2026
      </footer>
    </main>
  );
}

