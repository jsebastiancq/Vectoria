import React from "react";

export function CarbonFootprint({ lang = "es" }) {
  const isEs = lang === "es";

  return (
    <div className="w-full h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isEs ? "Huella de Carbono" : "Carbon Footprint"}
          </h2>
          <p className="text-slate-500">
            {isEs
              ? "Monitoreo y gestión de impacto ambiental"
              : "Environmental impact monitoring and management"}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-vectoria-primary text-white rounded-xl text-sm font-semibold hover:bg-violet-900 transition-colors">
            {isEs ? "Nuevo Reporte" : "New Report"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="text-sm text-slate-500 mb-1">
            {isEs ? "Emisiones Totales (Mes)" : "Total Emissions (Month)"}
          </div>
          <div className="text-3xl font-bold text-slate-900">12.5 tCO2e</div>
          <div className="text-xs text-emerald-600 mt-2 font-medium">
            ↓ 8% {isEs ? "vs mes anterior" : "vs last month"}
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="text-sm text-slate-500 mb-1">
            {isEs ? "Activos Monitoreados" : "Monitored Assets"}
          </div>
          <div className="text-3xl font-bold text-slate-900">24/45</div>
          <div className="text-xs text-slate-400 mt-2">
            {isEs ? "53% de cobertura" : "53% coverage"}
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="text-sm text-slate-500 mb-1">
            {isEs ? "Ahorro Potencial" : "Potential Savings"}
          </div>
          <div className="text-3xl font-bold text-slate-900">4.2 tCO2e</div>
          <div className="text-xs text-vectoria-primary mt-2 font-medium">
            {isEs ? "3 acciones pendientes" : "3 pending actions"}
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm flex items-center justify-center p-12">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">🌱</div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            {isEs ? "Módulo en Construcción" : "Module Under Construction"}
          </h3>
          <p className="text-slate-500 mb-6">
            {isEs
              ? "Estamos desarrollando herramientas avanzadas para medir y reducir la huella de carbono de tus activos industriales."
              : "We are developing advanced tools to measure and reduce the carbon footprint of your industrial assets."}
          </p>
          <button className="px-6 py-3 border border-slate-200 rounded-full text-slate-600 font-semibold hover:bg-slate-50 transition-colors">
            {isEs ? "Notificarme cuando esté listo" : "Notify me when ready"}
          </button>
        </div>
      </div>
    </div>
  );
}
