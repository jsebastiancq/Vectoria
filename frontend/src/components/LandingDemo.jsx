import React from "react";

export function LandingDemo({ lang = "es" }) {
  const isEs = lang === "es";

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 p-6 bg-slate-50/50 rounded-[3rem] border border-slate-200 shadow-xl relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-vectoria-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      {/* Header with Traffic Lights */}
      <div className="flex items-center gap-2 mb-2 px-2 z-10">
        <div className="h-3 w-3 rounded-full bg-rose-500"></div>
        <div className="h-3 w-3 rounded-full bg-amber-500"></div>
        <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
        <span className="text-xs text-slate-400 font-mono ml-2">VectorIA Asset Profile Preview</span>
      </div>
      
      {/* Main Asset Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden z-10">
        {/* Asset Header & Photo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          {/* Photo Section */}
          <div className="md:col-span-1">
            <div className="aspect-square rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 relative group">
              <img 
                src="/assets/bomba.jpg" 
                alt="Centrifugal Pump" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1581092921461-eab62e97a782?q=80&w=1000&auto=format&fit=crop"; // Fallback image
                }}
              />
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold bg-white/90 text-slate-700 backdrop-blur-sm shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {isEs ? "En Operación" : "Operational"}
                </span>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                    {isEs ? "Bomba Centrífuga P-101" : "Centrifugal Pump P-101"}
                  </h2>
                  <p className="text-sm text-slate-500 font-mono mt-1">TAG: PU-101-A • SN: 4598-XJ-2023</p>
                </div>
                <button className="text-slate-400 hover:text-vectoria-primary transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path fillRule="evenodd" d="M3 6a3 3 0 013-3h2.25a3 3 0 013 3v2.25a3 3 0 01-3 3H6a3 3 0 01-3-3V6zm9.75 0a3 3 0 013-3H18a3 3 0 013 3v2.25a3 3 0 01-3 3h-2.25a3 3 0 01-3-3V6zM3 15.75a3 3 0 013-3h2.25a3 3 0 013 3V18a3 3 0 01-3 3H6a3 3 0 01-3-3v-2.25zm9.75 0a3 3 0 013-3H18a3 3 0 013 3V18a3 3 0 01-3 3h-2.25a3 3 0 01-3-3v-2.25z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            {/* ISO Taxonomy Grid */}
            <div className="grid grid-cols-2 gap-3 bg-slate-50/80 p-4 rounded-2xl border border-slate-100">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{isEs ? "Ubicación" : "Location"}</span>
                <p className="text-xs font-medium text-slate-700">{isEs ? "Planta Procesos A - Nivel 2" : "Process Plant A - Level 2"}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{isEs ? "Clase ISO 14224" : "ISO 14224 Class"}</span>
                <p className="text-xs font-medium text-slate-700">{isEs ? "Bomba / Centrífuga" : "Pump / Centrifugal"}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{isEs ? "Sistema" : "System"}</span>
                <p className="text-xs font-medium text-slate-700">{isEs ? "Alimentación Caldera" : "Boiler Feed"}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{isEs ? "Criticidad" : "Criticality"}</span>
                <p className="text-xs font-medium text-rose-600 font-bold">{isEs ? "Alta (A)" : "High (A)"}</p>
              </div>
            </div>

            {/* Digital Repository Section */}
            <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                  {isEs ? "Repositorio Digital" : "Digital Repository"}
                </span>
                <button className="flex items-center gap-1 text-[10px] text-vectoria-primary font-medium hover:bg-violet-50 px-2 py-1 rounded-full transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                    <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                  </svg>
                  {isEs ? "Adjuntar" : "Attach"}
                </button>
              </div>
              <div className="space-y-2">
                {[
                  { name: "Manual_Operacion_V2.pdf", size: "2.4 MB", type: "pdf", date: "12 Oct 2024" },
                  { name: "Plano_PID_A103.dwg", size: "5.1 MB", type: "cad", date: "05 Nov 2024" },
                  { name: "Historial_Mtto_2024.xlsx", size: "840 KB", type: "xls", date: "15 Ene 2025" }
                ].map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200 hover:border-vectoria-primary/30 transition-all group cursor-pointer shadow-sm hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        file.type === 'pdf' ? 'bg-rose-50 text-rose-500' : 
                        file.type === 'cad' ? 'bg-blue-50 text-blue-500' : 'bg-emerald-50 text-emerald-500'
                      }`}>
                         {file.type === 'pdf' && (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                             <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" />
                             <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
                           </svg>
                         )}
                         {file.type === 'cad' && (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                             <path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clipRule="evenodd" />
                           </svg>
                         )}
                         {file.type === 'xls' && (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                             <path fillRule="evenodd" d="M3 3a2 2 0 012-2h14a2 2 0 012 2v18a2 2 0 01-2 2H5a2 2 0 01-2-2V3zm6.22 5.03a.75.75 0 00-1.06 1.06l2.22 2.22-2.22 2.22a.75.75 0 101.06 1.06l2.22-2.22 2.22 2.22a.75.75 0 101.06-1.06l-2.22-2.22 2.22-2.22a.75.75 0 00-1.06-1.06l-2.22 2.22-2.22-2.22z" clipRule="evenodd" />
                           </svg>
                         )}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-700 group-hover:text-vectoria-primary transition-colors">{file.name}</p>
                        <div className="flex items-center gap-2">
                          <p className="text-[9px] text-slate-400 font-mono">{file.size}</p>
                          <span className="text-[9px] text-slate-300">•</span>
                          <p className="text-[9px] text-slate-400">{file.date}</p>
                        </div>
                      </div>
                    </div>
                    <button className="p-1.5 text-slate-300 hover:text-vectoria-primary hover:bg-violet-50 rounded-full transition-all opacity-0 group-hover:opacity-100">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
                        <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Other Industrial Assets Preview */}
        <div className="border-t border-slate-100 bg-slate-50/30 px-6 py-4">
          <div className="flex justify-between items-center mb-3">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              {isEs ? "Otros Activos Monitoreados" : "Other Monitored Assets"}
            </p>
            <span className="text-[10px] font-medium text-vectoria-primary bg-violet-50 px-2 py-0.5 rounded-full">
              {isEs ? "Vista de Lista" : "List View"}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {[
              { 
                name: isEs ? "Válvula Control V-301" : "Control Valve V-301", 
                loc: isEs ? "Línea de Gas • TAG: V-301-G" : "Gas Line • TAG: V-301-G",
                status: "ok", 
                icon: "🔩",
                param: isEs ? "Presión: 120 PSI" : "Pressure: 120 PSI"
              },
              { 
                name: isEs ? "CNC Corte Plasma X5" : "Plasma CNC Cutter X5", 
                loc: isEs ? "Taller Metalmecánico • TAG: CNC-X5" : "Metal Workshop • TAG: CNC-X5",
                status: "warn", 
                icon: "⚙️",
                param: isEs ? "Temp: 85°C (Alta)" : "Temp: 85°C (High)"
              },
              { 
                name: isEs ? "Equipo Soldadura GMAW" : "GMAW Welding Unit", 
                loc: isEs ? "Estación de Armado • TAG: WELD-02" : "Assembly Station • TAG: WELD-02",
                status: "ok", 
                icon: "⚡",
                param: isEs ? "Eficiencia: 98%" : "Efficiency: 98%"
              }
            ].map((asset, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-vectoria-primary/30 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-lg border flex items-center justify-center text-xl group-hover:scale-105 transition-transform ${
                    asset.status === 'warn' ? 'bg-amber-50 border-amber-100 text-amber-600' : 'bg-slate-50 border-slate-100 text-slate-600'
                  }`}>
                    {asset.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-700 group-hover:text-vectoria-primary transition-colors">{asset.name}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-[10px] text-slate-500">{asset.loc}</p>
                      <span className="text-[10px] text-slate-300">•</span>
                      <p className="text-[10px] text-slate-500 font-mono bg-slate-100 px-1.5 rounded">{asset.param}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`px-2 py-1 rounded-full text-[10px] font-bold border ${
                    asset.status === 'ok' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                      : 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'
                  }`}>
                    {asset.status === 'ok' ? (isEs ? "Normal" : "Normal") : (isEs ? "Revisar" : "Check")}
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-slate-300 group-hover:text-vectoria-primary transition-colors">
                    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Smart Recommendations Section */}
        <div className="border-t border-slate-100 bg-gradient-to-b from-slate-50/50 to-white p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-violet-100 text-vectoria-primary">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813a3.75 3.75 0 002.576-2.576l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 010 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a2.625 2.625 0 00-1.91-1.91l-1.036-.258a.75.75 0 010-1.456l1.036-.258a2.625 2.625 0 001.91-1.91l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 010 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 01-1.422 0l-.395-1.183a1.5 1.5 0 00-.948-.948l-1.183-.395a.75.75 0 010-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0116.5 15z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-slate-800">
              {isEs ? "Recomendaciones Inteligentes" : "Smart Insights"}
            </h3>
          </div>

          <div className="space-y-3">
            {/* Insight 1 */}
            <div className="flex gap-3 items-start p-3 rounded-xl bg-amber-50 border border-amber-100/50">
              <div className="mt-0.5 text-amber-600">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-semibold">{isEs ? "Alerta Predictiva:" : "Predictive Alert:"}</span> {isEs 
                    ? "Se recomienda cambiar rodamiento del lado motor (SKF 6309). Se evidencia vibraciones reportadas por el ingeniero de campo en la última ronda." 
                    : "Motor side bearing replacement (SKF 6309) recommended. Field engineer reported vibrations in the last round."}
                </p>
                <button className="mt-2 text-[10px] font-medium text-amber-700 hover:text-amber-900 underline decoration-amber-300 underline-offset-2">
                  {isEs ? "Ver análisis de vibración →" : "View vibration analysis →"}
                </button>
              </div>
            </div>

            {/* Insight 2 */}
            <div className="flex gap-3 items-start p-3 rounded-xl bg-blue-50 border border-blue-100/50">
              <div className="mt-0.5 text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-semibold">{isEs ? "Mantenimiento Programado:" : "Scheduled Maintenance:"}</span> {isEs 
                    ? "El sistema registra un próximo mantenimiento preventivo de cambio de aceite y sellos según horas de operación acumuladas (4,950h / 5,000h)." 
                    : "System registers upcoming preventive oil and seal change based on accumulated operating hours (4,950h / 5,000h)."}
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <button className="px-2 py-1 rounded-md bg-white border border-blue-200 text-[10px] font-medium text-blue-700 shadow-sm hover:bg-blue-50">
                    {isEs ? "Generar OT Automática" : "Generate Auto WO"}
                  </button>
                  <span className="text-[10px] text-slate-400">{isEs ? "Vence en 2 días" : "Due in 2 days"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
