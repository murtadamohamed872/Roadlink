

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
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Roadside Assistance");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Thank you! ROADLINK has received your request. Online service connection is coming soon.");
  }

  return (
    <main className="min-h-screen bg-[#050914] text-white">

      <header className="border-b border-blue-900/50 bg-[#080f20]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <div className="flex items-center gap-3">
            <img
              src="/public/Public/17882A21-F627-401F-8C7C-C04FCBBB52ED.png"
              alt="ROADLINK Logo"
              className="h-16 w-16 rounded-xl object-contain"
            />

            <div>
              <h1 className="text-2xl font-black tracking-widest text-white">
                ROADLINK
              </h1>
              <p className="text-xs tracking-wider text-blue-300">
                YOUR ROAD. YOUR SUPPORT.
              </p>
            </div>
          </div>

          <a
            href="/login"
            className="rounded-full border border-blue-400 px-5 py-2 text-sm font-bold text-blue-300 hover:bg-blue-500 hover:text-white"
          >
            Login
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden px-5 py-20 text-center md:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/50 via-[#050914] to-[#050914]" />

        <div className="relative mx-auto max-w-4xl">

          <p className="mb-5 font-bold tracking-[0.3em] text-blue-400">
            THE GLOBAL ROAD NETWORK
          </p>

          <h2 className="text-4xl font-black leading-tight md:text-7xl">
            EVERYTHING YOU NEED.
            <span className="block text-blue-400">
              EVERY MILE.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
            Roadside assistance, fuel, food, transportation, hotels and trusted
            service providers. Everything connected in one place, wherever the road takes you.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#request"
              className="rounded-full bg-blue-600 px-8 py-4 font-bold shadow-lg shadow-blue-900/40 hover:bg-blue-500"
            >
              Request Help
            </a>

            <a
              href="#services"
              className="rounded-full border border-gray-500 px-8 py-4 font-bold hover:border-blue-400 hover:text-blue-300"
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-16">

        <div className="mb-10 text-center">
          <p className="font-bold tracking-widest text-blue-400">
            OUR NETWORK
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Everything on the Road
          </h2>

          <p className="mt-3 text-gray-400">
            One platform. Multiple services. Global access.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-blue-900/50 bg-[#0b1426] p-6 transition hover:-translate-y-1 hover:border-blue-400"
            >
              <div className="text-4xl">{item.icon}</div>

              <h3 className="mt-5 text-lg font-bold text-blue-300">
                {item.name}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="request" className="bg-[#080f20] px-5 py-16">
        <div className="mx-auto max-w-2xl">

          <div className="text-center">
            <p className="font-bold tracking-widest text-blue-400">
              WE ARE HERE TO HELP
            </p>

            <h2 className="mt-3 text-3xl font-black">
              Request ROADLINK Help
            </h2>

            <p className="mt-3 text-gray-400">
              Tell us what you need and how to reach you.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-9 space-y-5 rounded-2xl border border-blue-900/50 bg-[#0b1426] p-6 md:p-8"
          >

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-300">
                Full Name
              </label>

              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-gray-700 bg-[#050914] px-4 py-3 text-white outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-300">
                Phone Number
              </label>

              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                className="w-full rounded-xl border border-gray-700 bg-[#050914] px-4 py-3 text-white outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-300">
                Choose a Service
              </label>

              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-gray-700 bg-[#050914] px-4 py-3 text-white outline-none focus:border-blue-400"
              >
                {services.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-500"
            >
              Submit Request
            </button>

            {message && (
              <p className="text-center text-sm leading-6 text-blue-300">
                {message}
              </p>
            )}

          </form>
        </div>
      </section>

      <footer className="border-t border-blue-900/50 px-5 py-9 text-center">
        <h2 className="text-xl font-black tracking-widest">
          ROADLINK
        </h2>

        <p className="mt-2 text-sm text-blue-300">
          YOUR ROAD. YOUR SUPPORT.
        </p>

        <p className="mt-4 text-xs text-gray-500">
          © 2027 ROADLINK. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
