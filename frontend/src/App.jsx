import React, { useState, useEffect } from "react";
import { Dashboard } from "./pages/Dashboard.jsx";
import { Login } from "./components/Login.jsx";
import { LandingDemo } from "./components/LandingDemo.jsx";
import { Icons } from "./components/Icons.jsx";

export function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("landing"); // landing (when logged out)
  const [dashboardView, setDashboardView] = useState("general");
  const [lang, setLang] = useState("es");
  const [agentOpen, setAgentOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Agent chat state
  const [agentInput, setAgentInput] = useState("");
  const [agentSending, setAgentSending] = useState(false);
  const [agentError, setAgentError] = useState("");

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  useEffect(() => {
    function handleScroll() {
      if (typeof window === "undefined") return;
      setScrolled(window.scrollY > 10);
    }
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll);
      handleScroll();
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  function scrollToSection(id) {
    if (typeof document === "undefined") return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleLogin(userData) {
    setUser(userData);
    setDashboardView("general");
  }

  function handleLogout() {
    setUser(null);
    setView("landing");
  }

  async function handleSendAgent() {
    const value = agentInput.trim();
    if (!value || agentSending) return;
    const url = import.meta.env.VITE_VECTORIA_N8N_WEBHOOK_URL;
    if (!url) {
      setAgentError(
        lang === "es"
          ? "Configura VITE_VECTORIA_N8N_WEBHOOK_URL para enviar consultas."
          : "Set VITE_VECTORIA_N8N_WEBHOOK_URL to send queries."
      );
      return;
    }
    try {
      setAgentSending(true);
      setAgentError("");
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: value,
          lang,
          user,
          source: "vectoria-agent",
        }),
      });
      if (!response.ok) {
        throw new Error("Request failed");
      }
      setAgentInput("");
    } catch (error) {
      setAgentError(
        lang === "es"
          ? "No se pudo enviar la consulta. Inténtalo de nuevo."
          : "Could not send the query. Please try again."
      );
    } finally {
      setAgentSending(false);
    }
  }

  // If user is logged in, show Dashboard
  if (user) {
    return (
      <Dashboard 
        view={dashboardView} 
        setView={setDashboardView} 
        lang={lang} 
        user={user} 
        onLogout={handleLogout} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header
        className={`border-b border-slate-200 backdrop-blur transition-all duration-300 ${
          scrolled ? "bg-white/90 shadow-sm" : "bg-white/80"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-vectoria-primary to-slate-900 flex items-center justify-center text-xs font-semibold text-white">
              V
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">VectorIA</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                {lang === "es"
                  ? "Mantenimiento prescriptivo inteligente"
                  : "Prescriptive maintenance intelligence"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600 border border-slate-200 rounded-full px-1 py-0.5 bg-white">
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`px-2 py-0.5 rounded-full ${
                  lang === "es"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-0.5 rounded-full ${
                  lang === "en"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                EN
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView("login")}
                className="text-xs font-semibold text-white px-3 py-1.5 rounded-full bg-vectoria-primary hover:bg-violet-900"
              >
                {lang === "es" ? "Ingresar" : "Sign in"}
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 flex items-stretch justify-center px-4 py-6">
        <div className="w-full max-w-6xl flex flex-col md:flex-row gap-6">
          {view === "login" && (
            <div className="w-full flex flex-col items-center justify-center min-h-[60vh] py-12 relative">
               <div className="w-full max-w-md relative">
                 <button 
                   onClick={() => setView("landing")}
                   className="absolute -top-12 left-0 text-sm text-slate-500 hover:text-slate-900 flex items-center gap-1 font-medium bg-white/50 px-3 py-1 rounded-full border border-slate-200 backdrop-blur-sm"
                 >
                   <span className="text-lg leading-none pb-0.5">←</span> {lang === "es" ? "Volver" : "Back"}
                 </button>
                 <Login onLogin={handleLogin} lang={lang} />
               </div>
            </div>
          )}

          {view === "landing" && (
            <div className="w-full flex flex-col gap-12 pb-12 relative">
              <div className="pointer-events-none absolute -top-32 -right-24 w-80 h-80 bg-gradient-to-br from-vectoria-primary/40 via-purple-500/30 to-sky-400/40 opacity-70 blur-3xl animate-pulse" />
              <div className="pointer-events-none absolute top-40 -left-24 w-80 h-80 bg-gradient-to-tr from-slate-900/40 via-vectoria-primary/30 to-emerald-400/30 opacity-60 blur-3xl" />
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-slate-200 shadow-sm text-[11px] text-slate-600">
                  <button
                    type="button"
                    onClick={() => scrollToSection("features")}
                    className="px-2 py-1 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    {lang === "es" ? "Características" : "Features"}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("pricing")}
                    className="px-2 py-1 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    {lang === "es" ? "Planes" : "Plans"}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("testimonials")}
                    className="px-2 py-1 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    {lang === "es" ? "Testimonios" : "Testimonials"}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="px-2 py-1 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    {lang === "es" ? "Contacto" : "Contact"}
                  </button>
                </div>
              </div>
              <div className="w-full flex flex-col gap-8 items-center pt-8">
                <section className="flex-1 flex flex-col gap-6 items-center text-center">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1] animate-fade-in-up">
                    {lang === "es" 
                      ? <>Transforma datos en <span className="bg-gradient-to-r from-vectoria-primary via-violet-500 to-vectoria-primary bg-clip-text text-transparent animate-gradient-text">decisiones prescriptivas</span></>
                      : <>Turn data into <span className="bg-gradient-to-r from-vectoria-primary via-violet-500 to-vectoria-primary bg-clip-text text-transparent animate-gradient-text">prescriptive decisions</span></>}
                  </h1>
                  
                  <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                    {lang === "es"
                      ? "VectorIA impulsa la Industria 5.0 con mantenimiento prescriptivo: no solo predice fallas, sino que recomienda acciones precisas para optimizar activos, seguridad y sostenibilidad."
                      : "VectorIA powers Industry 5.0 with prescriptive maintenance: it doesn't just predict failures, but recommends precise actions to optimize assets, safety, and sustainability."}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                    <button
                      onClick={() => setView("login")}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-vectoria-primary text-white font-semibold px-8 py-4 shadow-lg shadow-vectoria-primary/25 hover:bg-violet-900 hover:scale-105 transition-all duration-200"
                    >
                      {lang === "es" ? "Ingresa a la plataforma" : "Enter the platform"}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                        <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-500 mt-4 justify-center">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">JD</div>
                      <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">AM</div>
                      <div className="w-8 h-8 rounded-full bg-slate-400 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">RK</div>
                    </div>
                    <p>
                      {lang === "es" 
                        ? "Confiado por +500 ingenieros de mantenimiento" 
                        : "Trusted by +500 maintenance engineers"}
                    </p>
                  </div>
                </section>
                
                </div>

              <section className="w-full max-w-5xl mx-auto pt-8 pb-8">
                <LandingDemo lang={lang} />
              </section>

              {/* Features Grid */}
              <section id="features" className="py-16">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">
                    {lang === "es" ? "Todo lo que necesitas para la excelencia operativa" : "Everything you need for operational excellence"}
                  </h2>
                  <p className="text-slate-600">
                    {lang === "es" 
                      ? "VectorIA combina estándares internacionales con IA avanzada." 
                      : "VectorIA combines international standards with advanced AI."}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    {
                      icon: <Icons.DocumentCheck className="w-10 h-10" />,
                      title: lang === "es" ? "Estándar ISO 14224" : "ISO 14224 Standard",
                      desc: lang === "es"
                        ? "Taxonomía estructurada para datos de confiabilidad e intercambio de información."
                        : "Structured taxonomy for reliability data and information exchange."
                    },
                    {
                      icon: <Icons.Brain className="w-10 h-10" />,
                      title: lang === "es" ? "IA Prescriptiva" : "Prescriptive AI",
                      desc: lang === "es"
                        ? "Agentes RAG que conocen tus manuales y sugieren acciones correctivas."
                        : "RAG agents that know your manuals and suggest corrective actions."
                    },
                    {
                      icon: <Icons.MagnifyingGlass className="w-10 h-10" />,
                      title: lang === "es" ? "Análisis de Causa Raíz" : "Root Cause Analysis",
                      desc: lang === "es"
                        ? "Identifica modos de falla recurrentes y optimiza tus planes de mantenimiento."
                        : "Identify recurring failure modes and optimize your maintenance plans."
                    },
                    {
                      icon: <Icons.CpuChip className="w-10 h-10" />,
                      title: lang === "es" ? "Machine Learning" : "Machine Learning",
                      desc: lang === "es"
                        ? "Modelos predictivos que aprenden del comportamiento histórico para anticipar anomalías."
                        : "Predictive models that learn from historical behavior to anticipate anomalies."
                    },
                    {
                      icon: <Icons.Wifi className="w-10 h-10" />,
                      title: lang === "es" ? "Monitoreo Remoto" : "Remote Monitoring",
                      desc: lang === "es"
                        ? "Integración IoT para telemetría en tiempo real de flotas y activos móviles."
                        : "IoT integration for real-time telemetry of fleets and mobile assets."
                    },
                    {
                      icon: <Icons.PresentationChart className="w-10 h-10" />,
                      title: lang === "es" ? "Análisis y KPIs" : "Analysis & KPIs",
                      desc: lang === "es"
                        ? "Tableros dinámicos para visualizar métricas críticas y rendimiento operativo."
                        : "Dynamic dashboards to visualize critical metrics and operational performance."
                    }
                  ].map((feature, i) => (
                    <div
                      key={i}
                      className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
                    >
                      <div className="text-vectoria-primary mb-4">{feature.icon}</div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Pricing Section */}
              <section
                id="pricing"
                className="py-8 bg-slate-900 rounded-[3rem] px-8 md:px-16 text-white relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-96 h-96 bg-vectoria-primary rounded-full blur-[128px] opacity-20 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500 rounded-full blur-[128px] opacity-10 pointer-events-none"></div>
                
                <div className="relative z-10">
                  <div className="text-center max-w-2xl mx-auto mb-12 pt-8">
                    <h2 className="text-3xl font-bold mb-4">
                      {lang === "es" ? "Planes flexibles para cada etapa" : "Flexible plans for every stage"}
                    </h2>
                    <p className="text-slate-300">
                      {lang === "es" 
                        ? "Comienza pequeño y escala a medida que crece tu madurez de mantenimiento." 
                        : "Start small and scale as your maintenance maturity grows."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {/* Free Plan */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:-translate-y-1 transition-all duration-200">
                      <h3 className="text-lg font-semibold mb-2">{lang === "es" ? "Starter" : "Starter"}</h3>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-3xl font-bold">$0</span>
                        <span className="text-sm text-slate-400">/mo</span>
                      </div>
                      <ul className="space-y-3 text-sm text-slate-300 mb-6">
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "1 Activo crítico" : "1 Critical asset"}</li>
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "Historial básico" : "Basic history"}</li>
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "Soporte comunitario" : "Community support"}</li>
                      </ul>
                      <button onClick={() => setView("login")} className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition">
                        {lang === "es" ? "Empezar gratis" : "Start free"}
                      </button>
                    </div>

                    {/* Pro Plan */}
                    <div className="bg-vectoria-primary rounded-2xl p-6 shadow-xl transform scale-105 border border-white/10 relative hover:-translate-y-1 hover:shadow-2xl transition-all duration-200">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {lang === "es" ? "Más popular" : "Most Popular"}
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{lang === "es" ? "Pro" : "Pro"}</h3>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-3xl font-bold">$49</span>
                        <span className="text-sm text-white/70">/mo</span>
                      </div>
                      <ul className="space-y-3 text-sm text-white/90 mb-6">
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "Hasta 25 activos" : "Up to 25 assets"}</li>
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "IA Prescriptiva" : "Prescriptive AI"}</li>
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "Exportación ISO 14224" : "ISO 14224 Export"}</li>
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "Soporte prioritario" : "Priority support"}</li>
                      </ul>
                      <button onClick={() => setView("login")} className="w-full py-2 rounded-xl bg-white text-vectoria-primary text-sm font-bold hover:bg-slate-50 transition">
                        {lang === "es" ? "Prueba de 14 días" : "14-day trial"}
                      </button>
                    </div>

                    {/* Scale Plan */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:-translate-y-1 transition-all duration-200">
                      <h3 className="text-lg font-semibold mb-2">{lang === "es" ? "Scale" : "Scale"}</h3>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-3xl font-bold">$199</span>
                        <span className="text-sm text-slate-400">/mo</span>
                      </div>
                      <ul className="space-y-3 text-sm text-slate-300 mb-6">
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "Hasta 100 activos" : "Up to 100 assets"}</li>
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "API de integración" : "Integration API"}</li>
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "Multi-usuario" : "Multi-user"}</li>
                        <li className="flex items-center gap-2">✓ {lang === "es" ? "Gerente de cuenta" : "Account manager"}</li>
                      </ul>
                      <button onClick={() => setView("login")} className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition">
                        {lang === "es" ? "Contactar ventas" : "Contact sales"}
                      </button>
                    </div>
                  </div>
                </div>
              </section>
              <section id="testimonials" className="py-16">
                <div className="max-w-3xl mx-auto text-center mb-10">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">
                    {lang === "es" ? "Lo que dicen los equipos de mantenimiento" : "What maintenance teams say"}
                  </h2>
                  <p className="text-slate-600">
                    {lang === "es"
                      ? "Historias reales de confiabilidad mejorada, menos fallas inesperadas y equipos más tranquilos."
                      : "Real stories of improved reliability, fewer unexpected failures, and calmer teams."}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-200">
                    <p className="text-sm text-slate-700 mb-4">
                      {lang === "es"
                        ? "“Pasamos de planear con intuición a justificar cada tarea con datos ISO 14224.”"
                        : "“We moved from gut feeling to justifying every task with ISO 14224 data.”"}
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Laura Gómez</p>
                      <p className="text-[11px] text-slate-500">
                        {lang === "es" ? "Jefe de Confiabilidad · Operador de Gas" : "Reliability Lead · Gas Operator"}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-200">
                    <p className="text-sm text-slate-700 mb-4">
                      {lang === "es"
                        ? "“VectorIA nos ayudó a priorizar activos APM críticos y reducir paradas no programadas.”"
                        : "“VectorIA helped us prioritize critical APM assets and reduce unplanned downtime.”"}
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Carlos Medina</p>
                      <p className="text-[11px] text-slate-500">
                        {lang === "es" ? "Gerente de Mantenimiento · Petroquímica" : "Maintenance Manager · Petrochemical"}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-200">
                    <p className="text-sm text-slate-700 mb-4">
                      {lang === "es"
                        ? "“Ahora podemos explicar al directorio dónde están los riesgos y cuánto nos cuestan.”"
                        : "“Now we can explain to the board where the risks are and what they cost us.”"}
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Andrea Ruiz</p>
                      <p className="text-[11px] text-slate-500">
                        {lang === "es" ? "Directora de Activos · Energía" : "Asset Director · Energy"}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
              <section
                id="contact"
                className="py-16 border-t border-slate-200 relative overflow-hidden"
              >
                <div className="pointer-events-none absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-vectoria-primary/40 via-purple-500/40 to-sky-400/20 opacity-60 blur-3xl" />
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-start relative z-10">
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-slate-900">
                      {lang === "es" ? "Conversemos sobre tu caso" : "Let’s talk about your use case"}
                    </h2>
                    <p className="text-slate-600 text-sm">
                      {lang === "es"
                        ? "Cuéntanos tu contexto de planta, criticidad de activos y retos actuales. Te proponemos un piloto acotado y medible."
                        : "Tell us about your plant context, asset criticality and current challenges. We propose a focused, measurable pilot."}
                    </p>
                    <div className="flex flex-col gap-2 text-xs text-slate-500">
                      <p>
                        {lang === "es"
                          ? "Tiempo de respuesta: menos de 24 horas hábiles."
                          : "Response time: under 24 business hours."}
                      </p>
                      <p>
                        {lang === "es"
                          ? "Equipo de soporte basado en LATAM."
                          : "Support team based in LATAM."}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                    <form className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-slate-600">
                            {lang === "es" ? "Nombre" : "Name"}
                          </label>
                          <input type="text" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-slate-600">
                            {lang === "es" ? "Apellido" : "Last name"}
                          </label>
                          <input type="text" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-600">
                          Email
                        </label>
                        <input type="email" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-600">
                          {lang === "es" ? "Mensaje" : "Message"}
                        </label>
                        <textarea rows={3} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60 resize-none" />
                      </div>
                      <button type="submit" className="w-full rounded-full bg-slate-900 text-white text-xs font-semibold py-3 hover:bg-black transition">
                        {lang === "es" ? "Enviar mensaje" : "Send message"}
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      </main>
      {agentOpen && (
        <div className="fixed bottom-24 right-4 max-w-xs w-[320px] bg-white rounded-3xl shadow-2xl border border-slate-200 p-4 z-50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-vectoria-primary to-slate-900 flex items-center justify-center text-xs font-semibold text-white">
                🤖
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  {lang === "es" ? "Chat de ayuda" : "Help chat"}
                </p>
                <p className="text-[11px] text-slate-500">
                  {lang === "es"
                    ? "Resuelve dudas sobre esta página y la demo de VectorIA."
                    : "Get help about this page and the VectorIA demo."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAgentOpen(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              ×
            </button>
          </div>
          <p className="text-xs text-slate-600 mb-3">
            {lang === "es"
              ? "Escribe tu pregunta sobre la página o alguna sección que no entiendas."
              : "Type your question about this page or any section you do not understand."}
          </p>
          <div className="space-y-2">
            <textarea
              value={agentInput}
              onChange={(e) => setAgentInput(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-[11px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60 resize-none"
              rows={3}
              placeholder={
                lang === "es"
                  ? "Ej. Bomba P-101 con vibración alta en último reporte."
                  : "E.g. Pump P-101 with high vibration in last report."
              }
            />
            {agentError && (
              <p className="text-[11px] text-rose-500">{agentError}</p>
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSendAgent}
                disabled={agentSending}
                className="flex-1 inline-flex items-center justify-center rounded-full bg-vectoria-primary text-white text-xs font-semibold py-2.5 hover:bg-violet-900 disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                {agentSending
                  ? lang === "es"
                    ? "Enviando..."
                    : "Sending..."
                  : lang === "es"
                  ? "Enviar a VectorIA"
                  : "Send to VectorIA"}
              </button>
            </div>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setAgentOpen((open) => !open)}
        className="fixed bottom-4 right-4 inline-flex items-center justify-center rounded-full bg-slate-900 text-white p-3 shadow-lg shadow-slate-900/40 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 z-40"
        aria-label={lang === "es" ? "Abrir chatbot de ayuda" : "Open help chatbot"}
      >
        <span className="h-7 w-7 rounded-full bg-gradient-to-br from-vectoria-primary to-slate-900 flex items-center justify-center text-lg">
          🤖
        </span>
      </button>
    </div>
  );
}
