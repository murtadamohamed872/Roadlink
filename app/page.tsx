

"use client";

import { useState } from "react";

const services = [
  {
    name: "Roadside Help",
    icon: "🚗",
    description: "Get help when your vehicle breaks down.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=900",
  },
  {
    name: "Towing",
    icon: "🚛",
    description: "Find reliable towing services nearby.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900",
  },
  {
    name: "Fuel Delivery",
    icon: "⛽",
    description: "Get fuel delivered wherever you are.",
    image: "https://images.unsplash.com/photo-1545262810-77515befe149?w=900",
  },
  {
    name: "Tire Service",
    icon: "🛞",
    description: "Flat tire help and tire replacement.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900",
  },
  {
    name: "ROADLINK FOOD",
    icon: "🍔",
    description: "Order meals, coffee and drinks on the road.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900",
  },
  {
    name: "Hotels & Rest",
    icon: "🏨",
    description: "Find hotels and places to rest.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
  },
  {
    name: "ROADLINK RIDE",
    icon: "🚕",
    description: "Connect with convenient ride services.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=900",
  },
  {
    name: "Service Providers",
    icon: "🔧",
    description: "Join ROADLINK as a service provider.",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900",
  },
];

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
    <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-2xl font-bold text-blue-700">
        📍 Your Live Location
      </h2>

      <iframe
        title="ROADLINK Location Map"
        src={mapUrl}
        className="h-80 w-full rounded-2xl border-0"
        loading="lazy"
        allowFullScreen
      />

      <button
        onClick={findLocation}
        className="mt-5 w-full rounded-xl bg-blue-600 p-4 font-bold text-white transition hover:bg-blue-700"
      >
        Find My Current Location
      </button>

      <p className="mt-3 text-center text-sm text-slate-500">
        {status || "Find your location to explore nearby services."}
      </p>
    </section>
  );
}

export default function Home() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-blue-700">
            ROADLINK
          </h1>
          <p className="text-sm text-slate-500">
            Your Road. Your Support.
          </p>
        </div>

        <a
          href="/auth"
          className="rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm"
        >
          Login
        </a>
      </header>

      <section className="mx-auto mt-8 max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-sky-500 p-7 text-white shadow-lg md:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-100">
          Welcome to ROADLINK
        </p>

        <h2 className="max-w-2xl text-3xl font-black leading-tight md:text-5xl">
          Everything You Need. Wherever the Road Takes You.
        </h2>

        <p className="mt-5 max-w-xl text-base leading-7 text-blue-50 md:text-lg">
          Roadside assistance, food, fuel, transportation and trusted
          service providers — all connected in one place.
        </p>

        <a
          href="#services"
          className="mt-7 inline-block rounded-xl bg-white px-7 py-4 font-bold text-blue-700 shadow"
        >
          Explore Services
        </a>
      </section>

      <section id="services" className="mx-auto mt-12 max-w-6xl">
        <div className="mb-6">
          <h2 className="text-3xl font-black text-slate-800">
            Explore Services
          </h2>
          <p className="mt-2 text-slate-500">
            Your road. Your services. Your choice.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <button
              key={service.name}
              type="button"
              onClick={() => setSelectedService(service.name)}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={service.image}
                alt={service.name}
                className="h-40 w-full object-cover"
              />

              <div className="p-5">
                <div className="mb-3 text-3xl">{service.icon}</div>

                <h3 className="text-xl font-bold text-slate-800">
                  {service.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {service.description}
                </p>

                <span className="mt-4 inline-block font-bold text-blue-600">
                  Explore →
                </span>
              </div>
            </button>
          ))}
        </div>

        {selectedService && (
          <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <h3 className="text-xl font-bold text-blue-800">
              {selectedService}
            </h3>
            <p className="mt-2 text-slate-600">
              Thank you for choosing ROADLINK. Service request
              connections are coming soon.
            </p>
            <button
              onClick={() => setSelectedService("")}
              className="mt-4 rounded-lg bg-blue-600 px-5 py-2 font-bold text-white"
            >
              Close
            </button>
          </div>
        )}
      </section>

      <div className="mx-auto max-w-6xl">
        <LocationMap />
      </div>

      <section className="mx-auto mt-12 max-w-6xl rounded-3xl bg-white p-8 text-center shadow-sm">
        <h2 className="text-3xl font-black text-slate-800">
          Join the ROADLINK Community
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-slate-500">
          Drivers and service providers are welcome. Create your
          account and become part of the ROADLINK network.
        </p>

        <a
          href="/auth"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-8 py-4 font-bold text-white"
        >
          Create Your Account
        </a>
      </section>

      <footer className="mt-14 border-t border-slate-200 py-7 text-center text-sm text-slate-500">
        ROADLINK © 2026 — Your Road. Your Support.
      </footer>
    </main>
  );
}
