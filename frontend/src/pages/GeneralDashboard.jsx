import React from "react";
import { Icons } from "../components/Icons";

export function GeneralDashboard({ lang }) {
  const isEs = lang === "es";

  const metrics = [
    {
      id: "assets",
      label: isEs ? "Activos Monitoreados" : "Monitored Assets",
      value: "142",
      subtext: isEs ? "98% Operativos" : "98% Operational",
      icon: <Icons.Factory className="w-6 h-6" />,
      color: "bg-blue-50 text-blue-600 border-blue-100",
      trend: "+5"
    },
    {
      id: "fleet",
      label: isEs ? "Gestión de Flota" : "Fleet Management",
      value: "18",
      subtext: isEs ? "Vehículos Registrados" : "Registered Vehicles",
      icon: <Icons.Truck className="w-6 h-6" />,
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
      trend: "+2"
    },
    {
      id: "work_orders",
      label: isEs ? "Órdenes de Trabajo" : "Work Orders",
      value: "24",
      subtext: isEs ? "Órdenes Activas" : "Active Orders",
      icon: <Icons.Clipboard className="w-6 h-6" />,
      color: "bg-amber-50 text-amber-600 border-amber-100",
      trend: "-3"
    },
    {
      id: "procedures",
      label: isEs ? "Procedimientos" : "Procedures",
      value: "56",
      subtext: isEs ? "Estándares ISO" : "ISO Standards",
      icon: <Icons.CheckBadge className="w-6 h-6" />,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
      trend: "+12"
    },
    {
      id: "integrity",
      label: isEs ? "Integridad" : "Integrity",
      value: "98%",
      subtext: isEs ? "Salud de Planta" : "Plant Health",
      icon: <Icons.ShieldCheck className="w-6 h-6" />,
      color: "bg-rose-50 text-rose-600 border-rose-100",
      trend: "0%"
    },
    {
      id: "inventory",
      label: isEs ? "Inventario" : "Inventory",
      value: "1,240",
      subtext: isEs ? "Items en Stock" : "Items in Stock",
      icon: <Icons.Box className="w-6 h-6" />,
      color: "bg-slate-50 text-slate-600 border-slate-100",
      trend: "-15"
    },
    {
      id: "reports",
      label: isEs ? "Reportes" : "Reports",
      value: "12",
      subtext: isEs ? "Generados este mes" : "Generated this month",
      icon: <Icons.ChartBar className="w-6 h-6" />,
      color: "bg-purple-50 text-purple-600 border-purple-100",
      trend: "+4"
    },
    {
      id: "carbon",
      label: isEs ? "Huella de Carbono" : "Carbon Footprint",
      value: "320t",
      subtext: isEs ? "CO2e Acumulado" : "CO2e YTD",
      icon: <Icons.Leaf className="w-6 h-6" />,
      color: "bg-teal-50 text-teal-600 border-teal-100",
      trend: "-8%"
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-slate-900">
          {isEs ? "Resumen General de Planta" : "Plant General Overview"}
        </h1>
        <p className="text-slate-500">
          {isEs 
            ? "Visión holística del estado operativo, activos y sostenibilidad." 
            : "Holistic view of operational status, assets, and sustainability."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <div 
            key={metric.id}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-vectoria-primary/20 transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${metric.color} bg-opacity-50`}>
                {metric.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                metric.trend.includes('-') ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
              }`}>
                {metric.trend}
              </span>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-1 group-hover:text-vectoria-primary transition-colors">
                {metric.value}
              </h3>
              <p className="text-sm font-semibold text-slate-700">{metric.label}</p>
              <p className="text-xs text-slate-500 mt-1">{metric.subtext}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions / Recent Activity Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            {isEs ? "Actividad Reciente" : "Recent Activity"}
          </h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer group/item">
                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover/item:bg-amber-50 group-hover/item:text-amber-500 transition-colors">
                  <Icons.Bolt />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-800">
                    {isEs ? "Alerta de Vibración - Bomba P-101" : "Vibration Alert - Pump P-101"}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {isEs ? "Detectada anomalía en rodamiento delantero" : "Anomaly detected in front bearing"}
                  </p>
                </div>
                <span className="text-xs text-slate-400">2h ago</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl text-white shadow-lg">
          <h3 className="text-lg font-bold mb-4">
            {isEs ? "Estado del Sistema" : "System Status"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-300">Server Uptime</span>
              <span className="text-sm font-mono text-emerald-400">99.9%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-300">Database</span>
              <span className="text-sm font-mono text-emerald-400">Connected</span>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-700">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-xs text-slate-400">
                  {isEs ? "Todos los sistemas operativos" : "All systems operational"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
