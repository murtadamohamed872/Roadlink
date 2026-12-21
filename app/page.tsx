
"use client";

import { useState } from "react";

const translations = {
  en: {
    nav1: "How it works",
    nav2: "Drivers",
    nav3: "Service providers",
    eyebrow: "YOUR JOURNEY. OUR CONNECTION.",
    title: "When the road gets tough, you're not alone.",
    lead: "ROADLINK connects drivers who need help with nearby service providers. One simple place to request help, find services, and keep moving.",
    request: "Request roadside help",
    provider: "Join as a service provider",
    features: "Everything you need on the road",
    food: "Food & Drinks",
    foodText: "Find nearby restaurants, coffee, and food delivery to your vehicle.",
    fuel: "Fuel Assistance",
    fuelText: "Find fuel services and roadside fuel delivery.",
    hotels: "Hotels & Rest",
    hotelsText: "Discover nearby hotels and places to rest.",
    auto: "Auto Services",
    autoText: "Connect with mechanics, tire services, and repairs.",
    stops: "Stops & Travel",
    stopsText: "Find useful stops and travel services along your route.",
    how: "How ROADLINK works",
    step1: "Choose what you need",
    step2: "Share your location",
    step3: "Connect with a service provider",
    footer: "Connecting drivers. Making every journey easier.",
    name: "Your name",
    phone: "Phone number",
    location: "Your location",
    service: "What service do you need?",
    send: "Prepare request",
    close: "Close",
    note: "This is a demonstration. Your request is not sent to a provider yet."
  },
  ar: {
    nav1: "كيف يعمل",
    nav2: "للسائقين",
    nav3: "مقدمو الخدمات",
    eyebrow: "رحلتك. نحن نربطك.",
    title: "عندما يصبح الطريق صعباً، أنت لست وحدك.",
    lead: "ROADLINK يربط السائقين الذين يحتاجون للمساعدة بمقدمي الخدمات القريبين منهم.",
    request: "اطلب مساعدة الطريق",
    provider: "انضم كمقدم خدمة",
    features: "كل ما تحتاجه على الطريق",
    food: "الطعام والمشروبات",
    foodText: "اعثر على المطاعم والقهوة وتوصيل الطعام إلى مركبتك.",
    fuel: "خدمات الوقود",
    fuelText: "اعثر على خدمات الوقود وتوصيل الوقود للطريق.",
    hotels: "الفنادق والراحة",
    hotelsText: "اكتشف الفنادق والأماكن القريبة للراحة.",
    auto: "خدمات السيارات",
    autoText: "تواصل مع الميكانيكيين وخدمات الإطارات والإصلاح.",
    stops: "محطات وت travel",
    stopsText: "اعثر على المحطات والخدمات المفيدة في طريقك.",
    how: "كيف يعمل ROADLINK",
    step1: "اختر الخدمة التي تحتاجها",
    step2: "شارك موقعك",
    step3: "تواصل مع مقدم الخدمة",
    footer: "نربط السائقين ونجعل كل رحلة أسهل.",
    name: "الاسم",
    phone: "رقم الهاتف",
    location: "موقعك",
    service: "ما الخدمة التي تحتاجها؟",
    send: "تجهيز الطلب",
    close: "إغلاق",
    note: "هذه نسخة تجريبية. لم يتم إرسال طلبك إلى مقدم خدمة بعد."
  },
  es: {
    nav1: "Cómo funciona",
    nav2: "Conductores",
    nav3: "Proveedores",
    eyebrow: "TU VIAJE. NUESTRA CONEXIÓN.",
    title: "Cuando el camino se pone difícil, no estás solo.",
    lead: "ROADLINK conecta a conductores que necesitan ayuda con proveedores de servicios cercanos.",
    request: "Solicitar asistencia",
    provider: "Unirse como proveedor",
    features: "Todo lo que necesitas en carretera",
    food: "Comida y bebidas",
    foodText: "Encuentra restaurantes, café y entrega de comida a tu vehículo.",
    fuel: "Asistencia de combustible",
    fuelText: "Encuentra servicios de combustible.",
    hotels: "Hoteles y descanso",
    hotelsText: "Descubre hoteles y lugares cercanos para descansar.",
    auto: "Servicios de vehículos",
    autoText: "Conecta con mecánicos y servicios de reparación.",
    stops: "Paradas y viajes",
    stopsText: "Encuentra paradas útiles durante tu viaje.",
    how: "Cómo funciona ROADLINK",
    step1: "Elige lo que necesitas",
    step2: "Comparte tu ubicación",
    step3: "Conecta con un proveedor",
    footer: "Conectando conductores. Facilitando cada viaje.",
    name: "Tu nombre",
    phone: "Número de teléfono",
    location: "Tu ubicación",
    service: "¿Qué servicio necesitas?",
    send: "Preparar solicitud",
    close: "Cerrar",
    note: "Esta es una demostración. Tu solicitud todavía no se envía."
  }
};

export default function Home() {
  const [lang, setLang] = useState<"en" | "ar" | "es">("en");
  const [showForm, setShowForm] = useState(false);
  const [role, setRole] = useState("Driver");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");

  const t = translations[lang];

  const services = [
    { icon: "🍔", title: t.food, description: t.foodText },
    { icon: "⛽", title: t.fuel, description: t.fuelText },
    { icon: "🏨", title: t.hotels, description: t.hotelsText },
    { icon: "🔧", title: t.auto, description: t.autoText },
    { icon: "🛣️", title: "Stops & Travel", description: t.stopsText }
  ];

  const openForm = (selectedRole: string) => {
    setRole(selectedRole);
    setShowForm(true);
  };

  return (
    <main dir={lang === "ar" ? "rtl" : "ltr"} style={{
      minHeight: "100vh",
      background: "#090b10",
      color: "#f7f4ee",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "22px 7%",
        borderBottom: "1px solid #292b32",
        flexWrap: "wrap",
        gap: 15
      }}>
        <div style={{ fontSize: 27, fontWeight: 900, letterSpacing: 3 }}>
          ROAD<span style={{ color: "#d6ad65" }}>LINK</span>
        </div>

        <nav style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
          <a href="#how" style={{ color: "#ddd", textDecoration: "none" }}>{t.nav1}</a>
          <a href="#services" style={{ color: "#ddd", textDecoration: "none" }}>{t.nav2}</a>
          <a href="#join" style={{ color: "#ddd", textDecoration: "none" }}>{t.nav3}</a>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as "en" | "ar" | "es")}
            style={{ padding: 9, borderRadius: 7, background: "#171a22", color: "white", border: "1px solid #555" }}
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="es">Español</option>
          </select>
        </nav>
      </header>

      <section style={{
        padding: "100px 8%",
        textAlign: "center",
        background: "radial-gradient(ellipse at top, #29251d 0%, #090b10 65%)"
      }}>
        <p style={{ color: "#d6ad65", letterSpacing: 4, fontSize: 13 }}>
          {t.eyebrow}
        </p>
        <h1 style={{
          fontSize: "clamp(38px, 7vw, 68px)",
          lineHeight: 1.12,
          maxWidth: 900,
          margin: "25px auto",
          fontWeight: 800
        }}>
          {t.title}
        </h1>
        <p style={{
          color: "#b9bbc3",
          fontSize: 18,
          lineHeight: 1.8,
          maxWidth: 700,
          margin: "0 auto 35px"
        }}>
          {t.lead}
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 15, flexWrap: "wrap" }}>
          <button onClick={() => openForm("Driver")} style={primaryButton}>
            {t.request}
          </button>
          <button onClick={() => openForm("Service Provider")} style={secondaryButton}>
            {t.provider}
          </button>
        </div>
      </section>

      <section id="services" style={{ padding: "65px 7%" }}>
        <h2 style={sectionTitle}>{t.features}</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: 18,
          marginTop: 35
        }}>
          {services.map((item) => (
            <article key={item.title} style={serviceCard}>
              <div style={{ fontSize: 38 }}>{item.icon}</div>
              <h3 style={{ color: "#e2bd7a" }}>{item.title}</h3>
              <p style={{ color: "#b9bbc3", lineHeight: 1.7 }}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" style={{
        padding: "70px 7%",
        background: "#11141c",
        textAlign: "center"
      }}>
        <h2 style={sectionTitle}>{t.how}</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: 25,
          marginTop: 35
        }}>
          {[t.step1, t.step2, t.step3].map((step, index) => (
            <div key={step} style={serviceCard}>
              <div style={{ fontSize: 32, color: "#d6ad65" }}>0{index + 1}</div>
              <h3>{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="join" style={{ padding: "65px 7%", textAlign: "center" }}>
        <h2 style={sectionTitle}>Be part of ROADLINK</h2>
        <p style={{ color: "#b9bbc3", lineHeight: 1.8 }}>
          Drivers and service providers, connected in one place.
        </p>
        <button onClick={() => openForm("Service Provider")} style={primaryButton}>
          {t.provider}
        </button>
      </section>

      {showForm && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,.82)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 18,
          zIndex: 10
        }}>
          <form onSubmit={(e) => {
            e.preventDefault();
            alert(t.note);
            setShowForm(false);
          }} style={{
            width: "100%",
            maxWidth: 430,
            padding: 25,
            borderRadius: 15,
            background: "#171a22",
            border: "1px solid #b58c4e"
          }}>
            <h2 style={{ color: "#e2bd7a" }}>{role}</h2>
            <input required placeholder={t.name} value={name}
              onChange={(e) => setName(e.target.value)} style={fieldStyle} />
            <input required placeholder={t.phone} value={phone}
              onChange={(e) => setPhone(e.target.value)} style={fieldStyle} />
            <input required placeholder={t.location} value={location}
              onChange={(e) => setLocation(e.target.value)} style={fieldStyle} />
            <input required placeholder={t.service} value={service}
              onChange={(e) => setService(e.target.value)} style={fieldStyle} />
            <button type="submit" style={primaryButton}>{t.send}</button>
            <button type="button" onClick={() => setShowForm(false)}
              style={{ ...secondaryButton, width: "100%", marginTop: 10 }}>
              {t.close}
            </button>
            <p style={{ color: "#aaa", fontSize: 12, lineHeight: 1.5 }}>{t.note}</p>
          </form>
        </div>
      )}

      <footer style={{
        padding: 30,
        textAlign: "center",
        borderTop: "1px solid #292b32",
        color: "#aaa"
      }}>
        <strong style={{ color: "#d6ad65" }}>ROADLINK</strong>
        <p>{t.footer}</p>
        <small>© 2026 ROADLINK. All rights reserved.</small>
      </footer>
    </main>
  );
}

const primaryButton = {
  background: "#d6ad65",
  color: "#101116",
  border: "none",
  borderRadius: 8,
  padding: "15px 24px",
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer"
} as const;

const secondaryButton = {
  background: "transparent",
  color: "#e5c58e",
  border: "1px solid #d6ad65",
  borderRadius: 8,
  padding: "15px 24px",
  fontSize: 15,
  cursor: "pointer"
} as const;

const sectionTitle = {
  fontSize: 32,
  textAlign: "center" as const,
  fontWeight: 800
};

const serviceCard = {
  background: "#171a22",
  border: "1px solid #30323a",
  borderRadius: 13,
  padding: 25,
  textAlign: "center" as const
};

const fieldStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box" as const,
  padding: 13,
  margin: "12px 0",
  borderRadius: 7,
  border: "1px solid #555",
  background: "#090b10",
  color: "white",
  fontSize: 15
};

