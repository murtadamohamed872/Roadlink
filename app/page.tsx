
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
    description: "Reliable towing services wherever you are.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900",
  },
  {
    name: "Fuel Delivery",
    icon: "⛽",
    description: "Get fuel delivered to your location.",
    image: "https://images.unsplash.com/photo-1545262810-77515befe149?w=900",
  },
  {
    name: "Tire Service",
    icon: "🛞",
    description: "Flat tire assistance and replacement.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900",
  },
  {
    name: "ROADLINK FOOD",
    icon: "🍔",
    description: "Meals, coffee and drinks on the road.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900",
  },
  {
    name: "Hotels & Rest",
    icon: "🏨",
    description: "Find hotels and comfortable places to rest.",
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
    <section className="mt-14 rounded-3xl border border-blue-200 bg-white p-5 shadow-lg">
      <h2 className="mb-4 text-2xl font-black text-blue-800">
        📍 ROADLINK LIVE LOCATION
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
        className="mt-5 w-full rounded-xl bg-blue-700 p-4 font-bold text-white hover:bg-blue-800"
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
    <main className="min-h-screen bg-slate-950 text-white">

      {/* HEADER */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6">
        <div>
          <h1 className="text-3xl font-black tracking-wider text-blue-400">
            ROADLINK
          </h1>
          <p className="text-sm text-slate-400">
            Your Road. Your Support.
          </p>
        </div>

        <a
          href="/login"
          className="rounded-full border border-blue-400 px-6 py-3 font-bold text-blue-300 hover:bg-blue-600 hover:text-white"
        >
          Login
        </a>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 pt-8">
        <div className="rounded-3xl border border-blue-400/30 bg-gradient-to-br from-blue-950 via-slate-900 to-slate-800 p-8 shadow-2xl md:p-14">

          <p className="mb-4 font-bold uppercase tracking-[0.25em] text-blue-400">
            Welcome to ROADLINK
          </p>

          <h2 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            Everything You Need.
            <span className="text-blue-400">
              {" "}Wherever the Road Takes You.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Roadside assistance, food, fuel, transportation,
            hotels and trusted service providers — all connected
            in one global platform.
          </p>

          <a
            href="#services"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg hover:bg-blue-500"
          >
            Explore Services →
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-16">

        <h2 className="text-3xl font-black md:text-4xl">
          Explore Services
        </h2>

        <p className="mt-3 text-slate-400">
          Your road. Your services. Your choice.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <button
              key={service.name}
              type="button"
              onClick={() => setSelectedService(service.name)}
              className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 text-left transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl"
            >
              <img
                src={service.image}
                alt={service.name}
                className="h-44 w-full object-cover"
              />

              <div className="p-5">
                <div className="mb-3 text-3xl">
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-blue-300">
                  {service.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {service.description}
                </p>

                <span className="mt-5 inline-block font-bold text-blue-400">
                  Explore →
                </span>
              </div>
            </button>
          ))}

        </div>

        {selectedService && (
          <div className="mt-8 rounded-2xl border border-blue-400/40 bg-slate-900 p-6">

            <h3 className="text-2xl font-bold text-blue-300">
              {selectedService}
            </h3>

            <p className="mt-3 text-slate-300">
              Thank you for choosing ROADLINK.
              Service request connections are coming soon.
            </p>

            <a
              href="/login"
              className="mt-5 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold text-white"
            >
              Login to ROADLINK
            </a>

            <button
              onClick={() => setSelectedService("")}
              className="ml-3 rounded-xl border border-slate-500 px-6 py-3"
            >
              Close
            </button>

          </div>
        )}

      </section>

      {/* LOCATION */}
      <div className="mx-auto max-w-7xl px-5">
        <LocationMap />
      </div>

      {/* JOIN */}
      <section className="mx-auto mt-16 max-w-7xl px-5 pb-16">

        <div className="rounded-3xl border border-blue-400/30 bg-slate-900 p-10 text-center">

          <h2 className="text-3xl font-black md:text-4xl">
            Join the ROADLINK Community
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Drivers and service providers are welcome.
            Create your account and become part of the ROADLINK network.
          </p>

          <a
            href="/login"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-9 py-4 font-bold text-white hover:bg-blue-500"
          >
            Create Your Account
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        <p className="font-bold tracking-widest text-blue-400">
          ROADLINK
        </p>
        <p className="mt-2">
          Your Road. Your Support.
        </p>
        <p className="mt-3">
          © 2027 ROADLINK. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}
