
"use client";

import { useState } from "react";

const services = [
  { icon: "🚗", name: "Roadside Assistance", desc: "Help whenever your vehicle breaks down." },
  { icon: "🚛", name: "Towing Service", desc: "Reliable towing when you need it." },
  { icon: "⛽", name: "Fuel Delivery", desc: "Fuel delivered to your location." },
  { icon: "🛞", name: "Tire Service", desc: "Flat tire and tire replacement assistance." },
  { icon: "🍔", name: "ROADLINK FOOD", desc: "Food, restaurants, coffee and drinks." },
  { icon: "🚕", name: "ROADLINK RIDE", desc: "Connect with transportation services." },
  { icon: "🏨", name: "Hotels & Rest", desc: "Find hotels and places to rest." },
  { icon: "🔧", name: "Service Providers", desc: "Connect with trusted road professionals." },
];

export default function Home() {
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  function findLocation() {
    if (!navigator.geolocation) {
      setLocation("Location is not supported by your browser.");
      return;
    }

    setLoading(true);
    setLocation("Finding your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        setLocation(`Latitude: ${lat.toFixed(5)} | Longitude: ${lon.toFixed(5)}`);
        setLoading(false);
      },
      () => {
        setLocation("Location access denied. Please enable location in your browser settings.");
        setLoading(false);
      }
    );
  }

  return (
    <main className="min-h-screen bg-[#05080f] text-white">
      <header className="border-b border-white/10 bg-[#080d18]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/public/17882A21-F627-401F-8C7C-C04FCBBB52ED.png"
              alt="ROADLINK Official Logo"
              className="h-14 w-14 rounded-xl object-contain"
            />
            <div>
              <h1 className="text-2xl font-black tracking-widest text-white">ROADLINK</h1>
              <p className="text-xs tracking-wider text-blue-400">YOUR ROAD. YOUR SUPPORT.</p>
            </div>
          </div>

          <a
            href="/login"
            className="rounded-full border border-blue-500 px-5 py-2 text-sm font-bold text-blue-300 transition hover:bg-blue-600 hover:text-white"
          >
            Login
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-blue-900/40">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/70 via-[#05080f] to-black" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-36">
          <p className="mb-5 text-sm font-bold tracking-[0.35em] text-blue-400">
            THE GLOBAL ROAD NETWORK
          </p>

          <h2 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            EVERYTHING YOU NEED.
            <span className="block text-blue-500">EVERY MILE.</span>
          </h2>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
            Roadside assistance, fuel, food, transportation, hotels and trusted
            service providers. Everything connected in one place, wherever the
            road takes you.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/login"
              className="rounded-lg bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-900/40 transition hover:bg-blue-500"
            >
              GET STARTED
            </a>

            <a
              href="#services"
              className="rounded-lg border border-white/20 px-8 py-4 font-bold text-white transition hover:border-blue-400 hover:text-blue-300"
            >
              EXPLORE SERVICES
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-12 text-center">
          <p className="font-bold tracking-[0.3em] text-blue-400">ROADLINK NETWORK</p>
          <h2 className="mt-3 text-3xl font-black md:text-5xl">Everything Along Your Road</h2>
          <p className="mt-4 text-gray-400">
            One platform. Multiple services. Every road user.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.name}
              className="rounded-2xl border border-white/10 bg-[#0c1423] p-7 transition hover:-translate-y-1 hover:border-blue-500/60"
            >
              <div className="text-4xl">{service.icon}</div>
              <h3 className="mt-5 text-lg font-bold text-white">{service.name}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-400">{service.desc}</p>
              <a
                href="/login"
                className="mt-6 inline-block text-sm font-bold text-blue-400 hover:text-blue-300"
              >
                Explore service →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#080d18] px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-bold tracking-[0.3em] text-blue-400">LIVE ROAD LOCATION</p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              Your Location. Your Connection.
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              Find your location and connect with road services around you.
              Location sharing requires your permission.
            </p>

            <button
              onClick={findLocation}
              disabled={loading}
              className="mt-7 rounded-lg bg-blue-600 px-7 py-4 font-bold transition hover:bg-blue-500 disabled:opacity-50"
            >
              {loading ? "FINDING LOCATION..." : "FIND MY LOCATION"}
            </button>

            {location && (
              <p className="mt-5 break-words text-sm text-blue-300">{location}</p>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-blue-500/30 bg-[#101a2c]">
            <iframe
              title="ROADLINK Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-88.2%2C41.5%2C-87.2%2C42.2&layer=mapnik"
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-24 text-center">
        <p className="font-bold tracking-[0.3em] text-blue-400">JOIN THE NETWORK</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-black md:text-5xl">
          Your Road. Your Services. Your Choice.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-gray-400">
          Join ROADLINK as a driver or become a trusted service provider.
        </p>
        <a
          href="/login"
          className="mt-9 inline-block rounded-lg bg-blue-600 px-10 py-4 font-bold text-white transition hover:bg-blue-500"
        >
          JOIN ROADLINK
        </a>
      </section>

      <footer className="border-t border-white/10 bg-black px-5 py-8 text-center">
        <p className="font-black tracking-[0.3em] text-white">ROADLINK</p>
        <p className="mt-2 text-sm text-gray-500">Your Road. Your Support.</p>
        <p className="mt-5 text-xs text-gray-600">© 2027 ROADLINK. All rights reserved.</p>
      </footer>
    </main>
  );
}


