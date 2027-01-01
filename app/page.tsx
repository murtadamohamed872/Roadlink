
"use client";

import { useState } from "react";

const services = [
  { name: "Roadside Help", icon: "🚗", desc: "Professional roadside assistance whenever you need it.", tag: "24/7 SUPPORT" },
  { name: "Towing", icon: "🚛", desc: "Reliable towing for cars, vans and trucks.", tag: "TOWING" },
  { name: "Fuel Delivery", icon: "⛽", desc: "Fuel delivered directly to your location.", tag: "ON THE ROAD" },
  { name: "Tire Service", icon: "🛞", desc: "Flat tire assistance and tire replacement.", tag: "TIRE CARE" },
  { name: "ROADLINK FOOD", icon: "🍔", desc: "Meals, coffee and drinks delivered to you.", tag: "FOOD DELIVERY" },
  { name: "Hotels & Rest", icon: "🏨", desc: "Find comfortable hotels and rest stops.", tag: "TRAVEL" },
  { name: "ROADLINK RIDE", icon: "🚕", desc: "Connect with convenient transportation services.", tag: "TRANSPORT" },
  { name: "Service Providers", icon: "🔧", desc: "Register your business and serve the ROADLINK community.", tag: "PARTNERS" },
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
      () => setStatus("Please allow location access in Safari."),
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
    <section className="mt-20 rounded-3xl border border-blue-400/20 bg-slate-900 p-5 md:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
          LOCATION SERVICES
        </p>
        <h2 className="mt-2 text-3xl font-black text-white">
          Your Road. Your Location.
        </h2>
        <p className="mt-2 text-slate-400">
          Find your current location and explore the road ahead.
        </p>
      </div>

      <iframe
        title="ROADLINK Live Location"
        src={mapUrl}
        className="h-80 w-full rounded-2xl border-0"
        loading="lazy"
        allowFullScreen
      />

      <button
        onClick={findLocation}
        className="mt-5 w-full rounded-xl bg-blue-600 p-4 font-bold text-white transition hover:bg-blue-500"
      >
        📍 Find My Current Location
      </button>

      <p className="mt-3 text-center text-sm text-slate-400">
        {status || "Your location is ready to be detected."}
      </p>
    </section>
  );
}

export default function Home() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <main className="min-h-screen overflow-hidden bg-[#05080f] text-white">

      {/* NAVIGATION */}
      <header className="border-b border-white/10 bg-[#05080f]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">

          <a href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/50 bg-blue-950 text-2xl font-black text-blue-400">
              RL
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-widest">
                ROAD<span className="text-blue-400">LINK</span>
              </h1>
              <p className="text-[10px] tracking-[0.25em] text-slate-400">
                YOUR ROAD. YOUR SUPPORT.
              </p>
            </div>
          </a>

          <a
            href="/login"
            className="rounded-full border border-blue-400 px-6 py-3 text-sm font-bold text-blue-300 transition hover:bg-blue-600 hover:text-white"
          >
            Login
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative px-5 py-20 md:py-32">
        <div className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">

            <p className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-blue-400">
              <span className="h-px w-10 bg-blue-400" />
              THE GLOBAL ROAD NETWORK
            </p>

            <h2 className="text-5xl font-black leading-[1.1] tracking-tight md:text-7xl">
              EVERYTHING
              <br />
              YOU NEED.
              <br />
              <span className="text-blue-400">
                EVERY MILE.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Roadside assistance, fuel, food, transportation,
              hotels and trusted service providers.
              Everything connected through ROADLINK.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500"
              >
                Explore Services →
              </a>

              <a
                href="/login"
                className="rounded-xl border border-white/20 px-8 py-4 font-bold text-white transition hover:border-blue-400"
              >
                Join ROADLINK
              </a>
            </div>

          </div>

          <div className="mt-16 grid grid-cols-3 gap-3 border-t border-white/10 pt-8 md:max-w-3xl md:gap-10">
            <div>
              <p className="text-xl font-black text-blue-400 md:text-3xl">GLOBAL</p>
              <p className="mt-2 text-xs text-slate-400 md:text-sm">Our Vision</p>
            </div>
            <div>
              <p className="text-xl font-black text-blue-400 md:text-3xl">24/7</p>
              <p className="mt-2 text-xs text-slate-400 md:text-sm">Road Support</p>
            </div>
            <div>
              <p className="text-xl font-black text-blue-400 md:text-3xl">ONE</p>
              <p className="mt-2 text-xs text-slate-400 md:text-sm">Connected Platform</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#090e19] px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              DISCOVER ROADLINK
            </p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Everything on the Road.
            </h2>
            <p className="mt-4 max-w-2xl text-slate-400">
              One platform connecting drivers, passengers,
              businesses and service providers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <button
                key={service.name}
                type="button"
                onClick={() => setSelectedService(service.name)}
                className="group rounded-2xl border border-white/10 bg-[#101827] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:bg-[#14243b]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-4xl">{service.icon}</span>
                  <span className="text-[9px] font-bold tracking-widest text-blue-400">
                    {service.tag}
                  </span>
                </div>

                <h3 className="text-xl font-black text-white">
                  {service.name}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                  {service.desc}
                </p>

                <div className="mt-6 font-bold text-blue-400 transition group-hover:text-white">
                  Explore Service →
                </div>
              </button>
            ))}
          </div>

          {selectedService && (
            <div className="mt-8 rounded-2xl border border-blue-400/30 bg-[#101827] p-6">
              <h3 className="text-2xl font-bold text-blue-400">
                {selectedService}
              </h3>
              <p className="mt-3 text-slate-300">
                Thank you for choosing ROADLINK.
                Sign in to continue exploring our platform.
              </p>
              <a
                href="/login"
                className="mt-5 inline-block rounded-xl bg-blue-600 px-7 py-3 font-bold text-white"
              >
                Continue to Login
              </a>
              <button
                onClick={() => setSelectedService("")}
                className="ml-3 rounded-xl border border-white/20 px-6 py-3"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </section>

      {/* LOCATION */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <LocationMap />
      </section>

      {/* JOIN */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-blue-400/30 bg-gradient-to-br from-blue-950 to-slate-900 p-10 text-center md:p-16">

          <p className="text-xs font-bold tracking-[0.3em] text-blue-300">
            BECOME PART OF THE NETWORK
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            YOUR JOURNEY.
            <br />
            <span className="text-blue-400">OUR CONNECTION.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-slate-300">
            Whether you are a driver or a service provider,
            there is a place for you in ROADLINK.
          </p>

          <a
            href="/login"
            className="mt-9 inline-block rounded-xl bg-blue-600 px-10 py-4 font-bold text-white transition hover:bg-blue-500"
          >
            Create Your Account →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#03060b] px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">

          <div>
            <p className="text-2xl font-black tracking-widest">
              ROAD<span className="text-blue-400">LINK</span>
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Your Road. Your Support.
            </p>
          </div>

          <p className="text-xs text-slate-500">
            © 2027 ROADLINK. All Rights Reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}

