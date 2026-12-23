
"use client";

import { useState, type FormEvent } from "react";
import LocationMap from "./LocationMap";

type Language = "en" | "ar" | "ru" | "es";

const translations = {
  en: {
    title: "ROADLINK",
    subtitle: "When the road gets tough, you're not alone.",
    description: "Connecting drivers with roadside assistance, service providers and food.",
    help: "Request Help",
    drivers: "Drivers",
    providers: "Service Providers",
    food: "ROADLINK FOOD",
    how: "How It Works",
    contact: "Contact",
    tagline: "YOUR ROAD. YOUR SUPPORT.",
    driverText: "Find roadside assistance, food, fuel and support.",
    providerText: "Join ROADLINK and connect with drivers who need your services.",
    foodText: "Restaurants, meals, coffee and drinks delivered to drivers.",
    join: "Join ROADLINK",
    order: "Order Food",
    request: "Request Driver Assistance",
    formName: "Full Name",
    phone: "Phone Number",
    location: "Current Location",
    details: "Describe what you need",
    submit: "Submit Request",
    steps: ["Request", "Connect", "Get Help"],
    stepDetails: [
      "Tell us what you need.",
      "Connect with a service provider.",
      "Receive the service you need."
    ],
    thanks: "Your request has been recorded. Online service connection is coming soon.",
    support: "Contact Support",
    footer: "Your Road. Your Support.",
    types: [
      "Roadside Help",
      "Towing",
      "Fuel Delivery",
      "Tire Service",
      "Food Delivery",
      "Service Provider Registration"
    ]
  },
  ar: {
    title: "رودلينك",
    subtitle: "عندما يصبح الطريق صعباً، نحن معك.",
    description: "منصة تربط السائقين بخدمات الطريق ومقدمي الخدمات والطعام.",
    help: "اطلب المساعدة",
    drivers: "السائقون",
    providers: "مقدمو الخدمات",
    food: "رودلينك للطعام",
    how: "كيف نعمل",
    contact: "اتصل بنا",
    tagline: "طريقك. نحن معك.",
    driverText: "اعثر على المساعدة والطعام والوقود وخدمات الطريق.",
    providerText: "انضم إلى رودلينك وتواصل مع السائقين الذين يحتاجون إلى خدماتك.",
    foodText: "مطاعم ووجبات وقهوة ومشروبات تصل إلى السائقين.",
    join: "انضم إلى رودلينك",
    order: "اطلب الطعام",
    request: "اطلب مساعدة السائق",
    formName: "الاسم الكامل",
    phone: "رقم الهاتف",
    location: "موقعك الحالي",
    details: "اشرح ما تحتاج إليه",
    submit: "إرسال الطلب",
    steps: ["اطلب", "تواصل", "احصل على المساعدة"],
    stepDetails: [
      "أخبرنا بما تحتاج إليه.",
      "تواصل مع مقدم الخدمة.",
      "احصل على الخدمة التي تحتاجها."
    ],
    thanks: "تم تسجيل طلبك. ربط الخدمات المباشر قيد التطوير.",
    support: "تواصل مع الدعم",
    footer: "طريقك. نحن معك.",
    types: [
      "مساعدة على الطريق",
      "سحب المركبات",
      "توصيل الوقود",
      "خدمة الإطارات",
      "توصيل الطعام",
      "تسجيل مقدم خدمة"
    ]
  },
  ru: {
    title: "ROADLINK",
    subtitle: "Даже в трудной дороге вы не одни.",
    description: "Платформа объединяет водителей, дорожные службы и доставку еды.",
    help: "Запросить помощь",
    drivers: "Водители",
    providers: "Поставщики услуг",
    food: "ROADLINK FOOD",
    how: "Как это работает",
    contact: "Контакты",
    tagline: "ВАША ДОРОГА. НАША ПОДДЕРЖКА.",
    driverText: "Помощь на дороге, еда, топливо и другие услуги.",
    providerText: "Присоединяйтесь к ROADLINK и находите водителей, которым нужны ваши услуги.",
    foodText: "Рестораны, еда, кофе и напитки с доставкой водителям.",
    join: "Присоединиться",
    order: "Заказать еду",
    request: "Запросить помощь водителю",
    formName: "Полное имя",
    phone: "Номер телефона",
    location: "Текущее местоположение",
    details: "Опишите, что вам нужно",
    submit: "Отправить запрос",
    steps: ["Запрос", "Связь", "Помощь"],
    stepDetails: [
      "Сообщите, что вам нужно.",
      "Свяжитесь с поставщиком услуг.",
      "Получите необходимую помощь."
    ],
    thanks: "Ваш запрос записан. Подключение онлайн-сервисов скоро появится.",
    support: "Связаться с поддержкой",
    footer: "Ваша дорога. Наша поддержка.",
    types: [
      "Помощь на дороге",
      "Эвакуатор",
      "Доставка топлива",
      "Шиномонтаж",
      "Доставка еды",
      "Регистрация поставщика услуг"
    ]
  },
  es: {
    title: "ROADLINK",
    subtitle: "Cuando el camino se pone difícil, no estás solo.",
    description: "Conectamos conductores con asistencia en carretera, proveedores de servicios y comida.",
    help: "Solicitar ayuda",
    drivers: "Conductores",
    providers: "Proveedores de servicios",
    food: "ROADLINK FOOD",
    how: "Cómo funciona",
    contact: "Contacto",
    tagline: "TU CAMINO. TU APOYO.",
    driverText: "Encuentra asistencia en carretera, comida, combustible y apoyo.",
    providerText: "Únete a ROADLINK y conecta con conductores que necesitan tus servicios.",
    foodText: "Restaurantes, comidas, café y bebidas entregados a los conductores.",
    join: "Únete a ROADLINK",
    order: "Pedir comida",
    request: "Solicitar asistencia",
    formName: "Nombre completo",
    phone: "Número de teléfono",
    location: "Ubicación actual",
    details: "Describe lo que necesitas",
    submit: "Enviar solicitud",
    steps: ["Solicitar", "Conectar", "Recibir ayuda"],
    stepDetails: [
      "Cuéntanos qué necesitas.",
      "Conéctate con un proveedor de servicios.",
      "Recibe el servicio que necesitas."
    ],
    thanks: "Tu solicitud ha sido registrada. La conexión de servicios en línea estará disponible próximamente.",
    support: "Contactar soporte",
    footer: "Tu camino. Tu apoyo.",
    types: [
      "Asistencia en carretera",
      "Remolque",
      "Entrega de combustible",
      "Servicio de neumáticos",
      "Entrega de comida",
      "Registro de proveedor"
    ]
  }
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [active, setActive] = useState("home");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [requestIndex, setRequestIndex] = useState(0);

  const t = translations[language];
  const isAr = language === "ar";

  function navigate(page: string) {
    setActive(page);
    setShowForm(false);
    setMessage("");
  }

  function openRequest(index: number) {
    setRequestIndex(index);
    setMessage("");
    setShowForm(true);
  }

  function submitRequest(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(t.thanks);
  }

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-950 text-white"
    >
      <header className="border-b border-yellow-500/30 px-5 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => navigate("home")}
            className="text-2xl font-black tracking-widest text-yellow-400"
          >
            ROADLINK
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="rounded-lg border border-yellow-500 bg-slate-900 px-3 py-2 text-sm"
              aria-label="Select language"
            >
              <option value="en">🇺🇸 English</option>
              <option value="ar">🇸🇦 العربية</option>
              <option value="ru">🇷🇺 Русский</option>
              <option value="es">🇪🇸 Español</option>
            </select>

            <button
              onClick={() => openRequest(0)}
              className="rounded-lg bg-yellow-400 px-4 py-2 font-bold text-black"
            >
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
          ["contact", t.contact]
        ].map(([page, label]) => (
          <button
            key={page}
            onClick={() => navigate(page)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              active === page
                ? "bg-yellow-400 text-black"
                : "bg-slate-800 text-white hover:bg-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        {active === "home" && (
          <>
            <p className="mb-5 font-bold tracking-widest text-yellow-400">
              {t.tagline}
            </p>
            <h1 className="mb-6 text-4xl font-black leading-tight md:text-6xl">
              {t.subtitle}
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300">
              {t.description}
            </p>
            <button
              onClick={() => openRequest(0)}
              className="rounded-xl bg-yellow-400 px-10 py-4 text-lg font-black text-black"
            >
              {t.help}
            </button>
          </>
        )}

        {active === "drivers" && (
          <>
            <h2 className="mb-5 text-4xl font-bold text-yellow-400">
              {t.drivers}
            </h2>
            <p className="mb-8 text-slate-300">{t.driverText}</p>
            <button
              onClick={() => openRequest(0)}
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black"
            >
              {t.request}
            </button>
          </>
        )}

        {active === "providers" && (
          <>
            <h2 className="mb-5 text-4xl font-bold text-yellow-400">
              {t.providers}
            </h2>
            <p className="mb-8 text-slate-300">{t.providerText}</p>
            <button
              onClick={() => openRequest(5)}
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black"
            >
              {t.join}
            </button>
          </>
        )}

        {active === "food" && (
          <>
            <h2 className="mb-5 text-4xl font-bold text-yellow-400">
              {t.food}
            </h2>
            <p className="mb-8 text-slate-300">{t.foodText}</p>
            <button
              onClick={() => openRequest(4)}
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black"
            >
              {t.order}
            </button>
          </>
        )}

        {active === "how" && (
          <>
            <h2 className="mb-8 text-4xl font-bold text-yellow-400">
              {t.how}
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {t.steps.map((heading, i) => (
                <div key={i} className="rounded-2xl bg-slate-800 p-7">
                  <p className="text-3xl font-black text-yellow-400">
                    0{i + 1}
                  </p>
                  <h3 className="my-3 text-xl font-bold">{heading}</h3>
                  <p className="text-slate-300">{t.stepDetails[i]}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {active === "contact" && (
          <>
            <h2 className="mb-5 text-4xl font-bold text-yellow-400">
              {t.contact}
            </h2>
            <a
              href="mailto:roadlink.support@gmail.com"
              className="text-lg text-yellow-400 underline"
            >
              {t.support}
            </a>
          </>
        )}

        {showForm && (
          <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-yellow-500/40 bg-slate-900 p-7 text-left">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-yellow-400">
                {t.types[requestIndex]}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-2xl text-white"
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form onSubmit={submitRequest} className="space-y-4">
              <input
                required
                name="name"
                placeholder={t.formName}
                className="w-full rounded-lg bg-slate-800 p-4 text-white"
              />
              <input
                required
                name="phone"
                type="tel"
                placeholder={t.phone}
                className="w-full rounded-lg bg-slate-800 p-4 text-white"
              />
              <input
                required
                name="location"
                placeholder={t.location}
                className="w-full rounded-lg bg-slate-800 p-4 text-white"
              />
              <select
                value={requestIndex}
                onChange={(e) => setRequestIndex(Number(e.target.value))}
                className="w-full rounded-lg bg-slate-800 p-4 text-white"
              >
                {t.types.map((type, index) => (
                  <option key={index} value={index}>
                    {type}
                  </option>
                ))}
              </select>
              <textarea
                name="details"
                placeholder={t.details}
                className="w-full rounded-lg bg-slate-800 p-4 text-white"
                rows={4}
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-yellow-400 p-4 font-black text-black"
              >
                {t.submit}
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

      <LocationMap />

      <footer className="border-t border-yellow-500/30 px-5 py-8 text-center text-sm text-slate-400">
        <p className="font-bold tracking-widest text-yellow-400">ROADLINK</p>
        <p className="mt-2">{t.footer}</p>
        <p className="mt-2">© 2026 ROADLINK. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
