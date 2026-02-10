import React from "react";

export function ReportsManagement({ lang = "es" }) {
  const isEs = lang === "es";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          {isEs ? "Reportes y Análisis" : "Reports & Analytics"}
        </h2>
        <p className="text-slate-500 text-sm">
          {isEs ? "Visualiza KPIs, costos y cumplimiento." : "Visualize KPIs, costs, and compliance."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">MTTR</h3>
          <p className="text-3xl font-bold text-slate-900">4.2h</p>
          <span className="text-xs text-emerald-600 font-medium">↓ 12% {isEs ? "vs mes anterior" : "vs last month"}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">{isEs ? "Cumplimiento PM" : "PM Compliance"}</h3>
          <p className="text-3xl font-bold text-slate-900">94%</p>
          <span className="text-xs text-emerald-600 font-medium">↑ 2% {isEs ? "vs mes anterior" : "vs last month"}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">{isEs ? "Costo Mantenimiento" : "Maintenance Cost"}</h3>
          <p className="text-3xl font-bold text-slate-900">$12,450</p>
          <span className="text-xs text-rose-600 font-medium">↑ 5% {isEs ? "vs mes anterior" : "vs last month"}</span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center h-64">
        <p className="text-slate-400 italic">
          {isEs ? "Gráficos detallados de tendencias (Placeholder)" : "Detailed trend charts (Placeholder)"}
        </p>
      </div>
    </div>
  );
}
