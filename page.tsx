
"use client";

import { useState } from "react";

const copy = {
  en: {
    nav1: "How it works", nav2: "Drivers", nav3: "Service providers",
    eyebrow: "A smarter way to get help",
    title: "When the road gets tough, you're not alone.",
    lead: "ROADLINK connects drivers who need roadside help with nearby service providers. One simple place to request help, respond, and stay connected.",
    request: "Request assistance", provider: "Join as a provider",
    stat: "One link. More support.", statText: "Built to connect people, services, and communities across the road.",
    how: "A connection that moves with you",
    step1: "Tell us what happened", desc1: "Share your location, vehicle, and the help you need.",
    step2: "Get connected", desc2: "Your request can be shared with participating service providers.",
    step3: "Choose your support", desc3: "Review responses and contact a provider directly.",
    driver: "Driver assistance request", providerTitle: "Service provider interest",
    name: "Your name", phone: "Phone number", location: "Current location",
    service: "Select a service",
    details: "Additional details", submit: "Prepare request",
    providerName: "Business / provider name",
    serviceArea: "Service area", join: "Prepare interest request",
    disclaimer: "Early MVP preview. Forms currently prepare a message on your device; they do not dispatch help or send data to ROADLINK. In an emergency, call local emergency services."
  },
  ar: {
    nav1: "كيف تعمل", nav2: "للسائقين", nav3: "مقدمو الخدمات",
    eyebrow: "طريقة أذكى للحصول على المساعدة",
    title: "عندما يصبح الطريق صعباً، لست وحدك.",
    lead: "تربط ROADLINK السائقين بمقدمي الخدمات القريبين.",
    request: "اطلب المساعدة", provider: "انضم كمقدم خدمة",
    stat: "رابط واحد. دعم أكبر.", statText: "منصة لربط الأشخاص والخدمات والمجتمعات على الطريق.",
    how: "تواصل يتحرك معك",
    step1: "أخبرنا بما حدث", desc1: "شارك موقعك ونوع مركبتك والمساعدة المطلوبة.",
    step2: "تواصل مع مقدمي الخدمة", desc2: "يمكن مشاركة طلبك مع مقدمي الخدمات المشاركين.",
    step3: "اختر المساعدة", desc3: "راجع الردود وتواصل مباشرة مع مقدم الخدمة.",
    driver: "طلب مساعدة سائق", providerTitle: "تسجيل مقدم خدمة",
    name: "اسمك", phone: "رقم الهاتف", location: "موقعك الحالي",
    service: "اختر الخدمة",
    details: "تفاصيل إضافية", submit: "جهّز الطلب",
    providerName: "اسم النشاط / مقدم الخدمة",
    serviceArea: "منطقة الخدمة", join: "جهّز طلب الانضمام",
    disclaimer: "هذه نسخة أولية تجريبية. النماذج تجهز رسالة على جهازك حالياً ولا ترسل طلبات فعلية. في الطوارئ اتصل بخدمات الطوارئ المحلية."
  },
  es: {
    nav1: "Cómo funciona", nav2: "Conductores", nav3: "Proveedores",
    eyebrow: "Una forma más inteligente de recibir ayuda",
    title: "Cuando el camino se complica, no estás solo.",
    lead: "ROADLINK conecta a conductores con proveedores de servicios cercanos.",
    request: "Solicitar asistencia", provider: "Unirse como proveedor",
    stat: "Un enlace. Más apoyo.", statText: "Conectamos personas, servicios y comunidades en la carretera.",
    how: "Una conexión que viaja contigo",
    step1: "Cuéntanos qué pasó", desc1: "Comparte tu ubicación y la ayuda que necesitas.",
    step2: "Conéctate", desc2: "Tu solicitud puede compartirse con proveedores participantes.",
    step3: "Elige tu ayuda", desc3: "Revisa las respuestas y contacta directamente al proveedor.",
    driver: "Solicitud de asistencia", providerTitle: "Registro de proveedor",
    name: "Tu nombre", phone: "Teléfono", location: "Ubicación actual",
    service: "Selecciona un servicio",
    details: "Detalles adicionales", submit: "Preparar solicitud",
    providerName: "Nombre del negocio",
    serviceArea: "Área de servicio", join: "Preparar solicitud de registro",
    disclaimer: "Vista previa inicial. Los formularios preparan un mensaje en tu dispositivo; no envían datos ni despachan ayuda. En una emergencia, llama a los servicios locales."
  }
};

const services = {
  en: [
    { group: "Roadside Assistance", items: [
      ["towing", "🚗 Towing"],
      ["fuel", "⛽ Fuel Delivery"],
      ["battery", "🔋 Battery Jump Start"],
      ["tire", "🛞 Flat Tire Assistance"],
      ["lockout", "🔑 Car Lockout"],
      ["mechanic", "🔧 Mobile Mechanic"],
      ["recovery", "🚨 Roadside Recovery"]
    ]},
    { group: "Food & Drinks", items: [
      ["food", "🍔 Food Delivery"],
      ["restaurant", "🍽️ Restaurants"],
      ["coffee", "☕ Coffee & Drinks"]
    ]},
    { group: "Travel Services", items: [
      ["hotel", "🏨 Hotels"],
      ["parking", "🅿️ Parking"],
      ["rest", "🛣️ Rest Stops"],
      ["truckstop", "🚛 Truck Stops"]
    ]}
  ],
  ar: [
    { group: "مساعدة على الطريق", items: [
      ["towing", "🚗 سحب السيارة"],
      ["fuel", "⛽ توصيل الوقود"],
      ["battery", "🔋 تشغيل البطارية"],
      ["tire", "🛞 إصلاح الإطارات"],
      ["lockout", "🔑 فتح السيارة"],
      ["mechanic", "🔧 ميكانيكي متنقل"],
      ["recovery", "🚨 إنقاذ المركبة"]
    ]},
    { group: "الطعام والمشروبات", items: [
      ["food", "🍔 توصيل الطعام"],
      ["restaurant", "🍽️ المطاعم"],
      ["coffee", "☕ القهوة والمشروبات"]
    ]},
    { group: "خدمات السفر", items: [
      ["hotel", "🏨 الفنادق"],
      ["parking", "🅿️ مواقف السيارات"],
      ["rest", "🛣️ استراحات الطريق"],
      ["truckstop", "🚛 محطات الشاحنات"]
    ]}
  ],
  es: [
    { group: "Asistencia en carretera", items: [
      ["towing", "🚗 Remolque"],
      ["fuel", "⛽ Entrega de combustible"],
      ["battery", "🔋 Arranque de batería"],
      ["tire", "🛞 Reparación de neumáticos"],
      ["lockout", "🔑 Apertura del vehículo"],
      ["mechanic", "🔧 Mecánico móvil"],
      ["recovery", "🚨 Rescate en carretera"]
    ]},
    { group: "Comida y bebidas", items: [
      ["food", "🍔 Entrega de comida"],
      ["restaurant", "🍽️ Restaurantes"],
      ["coffee", "☕ Café y bebidas"]
    ]},
    { group: "Servicios de viaje", items: [
      ["hotel", "🏨 Hoteles"],
      ["parking", "🅿️ Estacionamiento"],
      ["rest", "🛣️ Áreas de descanso"],
      ["truckstop", "🚛 Paradas de camiones"]
    ]}
  ]
};

export default function Home() {
  const [lang, setLang] = useState<"en" | "ar" | "es">("en");
  const t = copy[lang];
  const rtl = lang === "ar";
  const [message, setMessage] = useState("");

  function prepare(form: HTMLFormElement, type: string) {
    const data = new FormData(form);
    const lines = Array.from(data.entries())
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    setMessage(`${type}\n${lines}`);
  }

  return (
    <main className="shell" dir={rtl ? "rtl" : "ltr"}>
      <nav>
        <div className="logo">ROAD<span>LINK</span></div>
        <div className="navlinks">
          <a href="#how">{t.nav1}</a>
          <a href="#drivers">{t.nav2}</a>
          <a href="#providers">{t.nav3}</a>
        </div>
        <button className="lang" onClick={() =>
          setLang(lang === "en" ? "ar" : lang === "ar" ? "es" : "en")
        }>
          {lang.toUpperCase()} ▾
        </button>
      </nav>

      <section className="hero">
        <div>
          <div className="eyebrow">{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <div className="actions">
            <a className="btn" href="#drivers">{t.request}</a>
            <a className="btn secondary" href="#providers">{t.provider}</a>
          </div>
        </div>
        <div className="heroCard">
          <span className="tag">ROADLINK MVP</span>
          <div className="big">24/7</div>
          <h2>{t.stat}</h2>
          <p>{t.statText}</p>
        </div>
      </section>

      <section id="how">
        <div className="eyebrow">ROADLINK</div>
        <h2 className="sectionTitle">{t.how}</h2>
        <div className="grid">
          {[[t.step1, t.desc1], [t.step2, t.desc2], [t.step3, t.desc3]].map(([h, p], i) =>
            <div className="tile" key={h}>
              <span className="tag">0{i + 1}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          )}
        </div>
      </section>

      <section id="drivers" className="panel" style={{ marginTop: 48 }}>
        <div className="eyebrow">FOR DRIVERS</div>
        <h2 className="sectionTitle">{t.driver}</h2>
        <form onSubmit={e => {
          e.preventDefault();
          prepare(e.currentTarget, "ROADLINK Driver Assistance Request");
        }}>
          <div className="formGrid">
            <input name="name" placeholder={t.name} required />
            <input name="phone" type="tel" placeholder={t.phone} required />
            <input name="location" placeholder={t.location} required />

            <select name="service" required defaultValue="">
              <option value="" disabled>{t.service}</option>
              {services[lang].map(group => (
                <optgroup label={group.group} key={group.group}>
                  {group.items.map(([value, label]) => (
                    <option value={value} key={value}>{label}</option>
                  ))}
                </optgroup>
              ))}
            </select>

            <textarea name="details" placeholder={t.details} />
          </div>
          <button className="btn" type="submit">{t.submit}</button>
        </form>
      </section>

      <section id="providers" className="panel" style={{ marginTop: 18 }}>
        <div className="eyebrow">FOR SERVICE PROVIDERS</div>
        <h2 className="sectionTitle">{t.providerTitle}</h2>
        <form onSubmit={e => {
          e.preventDefault();
          prepare(e.currentTarget, "ROADLINK Provider Interest");
        }}>
          <div className="formGrid">
            <input name="provider" placeholder={t.providerName} required />
            <input name="phone" type="tel" placeholder={t.phone} required />
            <input name="area" placeholder={t.serviceArea} required />
            <select name="service" required defaultValue="">
              <option value="" disabled>{t.service}</option>
              {services[lang].map(group => (
                <optgroup label={group.group} key={group.group}>
                  {group.items.map(([value, label]) => (
                    <option value={value} key={value}>{label}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <button className="btn" type="submit">{t.join}</button>
        </form>
      </section>

      {message && (
        <section className="panel" style={{ marginTop: 18 }}>
          <h3>Prepared message</h3>
          <textarea readOnly value={message} />
          <button className="btn" onClick={() => navigator.clipboard?.writeText(message)}>
            Copy message
          </button>
        </section>
      )}

      <p className="notice">{t.disclaimer}</p>
      <footer>© 2026 ROADLINK. All rights reserved. · MVP preview</footer>
    </main>
  );
}
