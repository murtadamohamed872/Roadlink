

"use client";

import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState("en");
  const [active, setActive] = useState("home");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [requestType, setRequestType] = useState("Roadside Help");

  const isAr = language === "ar";

  const t = {
    title: isAr ? "رودلينك" : "ROADLINK",
    subtitle: isAr
      ? "نحن معك في كل طريق"
      : "When the road gets tough, you're not alone.",
    description: isAr
      ? "منصة تربط السائقين بمقدمي خدمات الطريق والطعام."
      : "Connecting drivers with roadside assistance, service providers and food.",
    help: isAr ? "اطلب المساعدة" : "Request Help",
    drivers: isAr ? "السائقون" : "Drivers",
    providers: isAr ? "مقدمو الخدمات" : "Service Providers",
    food: isAr ? "الطعام" : "ROADLINK FOOD",
    how: isAr ? "كيف نعمل" : "How It Works",
    contact: isAr ? "اتصل بنا" : "Contact",
  };

  function navigate(page: string) {
    setActive(page);
    setShowForm(false);
    setMessage("");
  }

  function submitRequest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(
      isAr
        ? "تم تسجيل طلبك على هذه الصفحة. ربط الطلب بمقدمي الخدمات يحتاج إلى إعداد النظام الخلفي."
        : "Your request has been captured on this page. Connecting it to service providers requires backend setup."
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-yellow-500/30 px-5 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <button onClick={() => navigate("home")}
            className="text-2xl font-black tracking-widest text-yellow-400">
            ROADLINK
          </button>

          <div className="flex items-center gap-3">
            <button onClick={() => setLanguage(isAr ? "en" : "ar")}
              className="rounded-lg border border-yellow-500 px-3 py-2 text-sm">
              {isAr ? "English" : "العربية"}
            </button>
            <button onClick={() => setShowForm(true)}
              className="rounded-lg bg-yellow-400 px-4 py-2 font-bold text-black">
              {t.help}
            </button>
          </div>
        </div>
      </header>

      <nav className="flex flex-wrap justify-center gap-3 border-b border-white/10 p-4">
        {[
          ["home", t.title],
          ["drivers", t.drivers],
          ["providers", t.providers],
          ["food", t.food],
          ["how", t.how],
          ["contact", t.contact],
        ].map(([page, label]) => (
          <button key={page}
            onClick={() => navigate(page)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              active === page
                ? "bg-yellow-400 text-black"
                : "bg-slate-800 text-white hover:bg-slate-700"
            }`}>
            {label}
          </button>
        ))}
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        {active === "home" && (
          <>
            <p className="mb-5 font-bold tracking-[0.3em] text-yellow-400">
              YOUR ROAD. YOUR SUPPORT.
            </p>
            <h1 className="mb-6 text-4xl font-black leading-tight md:text-6xl">
              {t.subtitle}
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300">
              {t.description}
            </p>
            <button onClick={() => setShowForm(true)}
              className="rounded-xl bg-yellow-400 px-10 py-4 text-lg font-black text-black hover:bg-yellow-300">
              {t.help}
            </button>
          </>
        )}

        {active === "drivers" && (
          <>
            <h2 className="mb-5 text-4xl font-bold text-yellow-400">
              {t.drivers}
            </h2>
            <p className="mb-8 text-slate-300">
              Find roadside assistance, food, fuel and support.
            </p>
            <button onClick={() => setShowForm(true)}
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black">
              Request Driver Assistance
            </button>
          </>
        )}

        {active === "providers" && (
          <>
            <h2 className="mb-5 text-4xl font-bold text-yellow-400">
              {t.providers}
            </h2>
            <p className="mb-8 text-slate-300">
              Join ROADLINK and connect with drivers who need your services.
            </p>
            <button onClick={() => {
              setRequestType("Service Provider Registration");
              setShowForm(true);
            }}
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black">
              Join ROADLINK
            </button>
          </>
        )}

        {active === "food" && (
          <>
            <h2 className="mb-5 text-4xl font-bold text-yellow-400">
              ROADLINK FOOD
            </h2>
            <p className="mb-8 text-slate-300">
              Restaurants, meals, coffee and drinks delivered to drivers.
            </p>
            <button onClick={() => {
              setRequestType("Food Delivery");
              setShowForm(true);
            }}
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black">
              Order Food
            </button>
          </>
        )}

        {active === "how" && (
          <>
            <h2 className="mb-8 text-4xl font-bold text-yellow-400">
              How ROADLINK Works
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                ["01", "Request", "Tell us what you need."],
                ["02", "Connect", "Connect with a service provider."],
                ["03", "Get Help", "Receive the service you need."],
              ].map(([number, heading, detail]) => (
                <div key={number} className="rounded-2xl bg-slate-800 p-7">
                  <p className="text-3xl font-black text-yellow-400">{number}</p>
                  <h3 className="my-3 text-xl font-bold">{heading}</h3>
                  <p className="text-slate-300">{detail}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {active === "contact" && (
          <>
            <h2 className="mb-5 text-4xl font-bold text-yellow-400">
              Contact ROADLINK
            </h2>
            <p className="mb-5 text-slate-300">
              Questions or interested in joining?
            </p>
            <a href="mailto:roadlink.support@gmail.com"
              className="text-lg text-yellow-400 underline">
              Contact Support
            </a>
          </>
        )}

        {showForm && (
          <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-yellow-500/40 bg-slate-900 p-7 text-left">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-yellow-400">
                {requestType}
              </h2>
              <button onClick={() => setShowForm(false)}
                className="text-2xl text-white">
                ×
              </button>
            </div>

            <form onSubmit={submitRequest} className="space-y-4">
              <input required placeholder="Full Name"
                className="w-full rounded-lg bg-slate-800 p-4 text-white" />
              <input required type="tel" placeholder="Phone Number"
                className="w-full rounded-lg bg-slate-800 p-4 text-white" />
              <input required placeholder="Current Location"
                className="w-full rounded-lg bg-slate-800 p-4 text-white" />
              <select value={requestType}
                onChange={(e) => setRequestType(e.target.value)}
                className="w-full rounded-lg bg-slate-800 p-4 text-white">
                <option>Roadside Help</option>
                <option>Towing</option>
                <option>Fuel Delivery</option>
                <option>Tire Service</option>
                <option>Food Delivery</option>
                <option>Service Provider Registration</option>
              </select>
              <textarea placeholder="Describe what you need"
                className="w-full rounded-lg bg-slate-800 p-4 text-white" />
              <button type="submit"
                className="w-full rounded-lg bg-yellow-400 p-4 font-black text-black">
                Submit Request
              </button>
            </form>

            {message && (
              <p className="mt-5 rounded-lg bg-slate-800 p-4 text-green-400">
                {message}
              </p>
            )}
          </div>
        )}
      </section>

      <footer className="border-t border-yellow-500/30 px-5 py-8 text-center text-sm text-slate-400">
        <p className="font-bold tracking-widest text-yellow-400">ROADLINK</p>
        <p className="mt-2">Your Road. Your Support.</p>
        <p className="mt-2">© 2026 ROADLINK. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
