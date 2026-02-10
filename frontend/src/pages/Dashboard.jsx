import React from "react";
import { GeneralDashboard } from "./GeneralDashboard.jsx";
import { AssetManagement } from "./AssetManagement.jsx";
import { FleetManagement } from "./FleetManagement.jsx";
import { IntegrityManagement } from "./IntegrityManagement.jsx";
import { WorkOrderManagement } from "./WorkOrderManagement.jsx";
import { ProceduresManagement } from "./ProceduresManagement.jsx";
import { InventoryManagement } from "./InventoryManagement.jsx";
import { ReportsManagement } from "./ReportsManagement.jsx";
import { CarbonFootprint } from "./CarbonFootprint.jsx";
import { Icons } from "../components/Icons";

export function Dashboard({ view, setView, lang, user, onLogout }) {
  const isEs = lang === "es";

  const menuItems = [
    { id: "general", labelEs: "Resumen General", labelEn: "Overview", icon: Icons.Home },
    { id: "assets", labelEs: "Gestión de Activos", labelEn: "Asset Mgmt", icon: Icons.Factory },
    { id: "fleet", labelEs: "Gestión de Flota", labelEn: "Fleet Mgmt", icon: Icons.Truck },
    { id: "work_orders", labelEs: "Órdenes de Trabajo", labelEn: "Work Orders", icon: Icons.Clipboard },
    { id: "procedures", labelEs: "Procedimientos", labelEn: "Procedures", icon: Icons.CheckBadge },
    { id: "integrity", labelEs: "Gestión de Integridad", labelEn: "Integrity Mgmt", icon: Icons.ShieldCheck },
    { id: "inventory", labelEs: "Inventario y Partes", labelEn: "Inventory & Parts", icon: Icons.Box },
    { id: "reports", labelEs: "Reportes y Análisis", labelEn: "Reports & Analytics", icon: Icons.ChartBar },
    { id: "carbon", labelEs: "Huella de Carbono", labelEn: "Carbon Footprint", icon: Icons.Leaf },
  ];

  const renderContent = () => {
    switch (view) {
      case "general":
        return <GeneralDashboard lang={lang} />;
      case "assets":
        return <AssetManagement lang={lang} />;
      case "fleet":
        return <FleetManagement lang={lang} />;
      case "integrity":
        return <IntegrityManagement lang={lang} />;
      case "work_orders":
        return <WorkOrderManagement lang={lang} />;
      case "procedures":
        return <ProceduresManagement lang={lang} />;
      case "inventory":
        return <InventoryManagement lang={lang} />;
      case "reports":
        return <ReportsManagement lang={lang} />;
      case "carbon":
        return <CarbonFootprint lang={lang} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <div className="text-6xl mb-4">👋</div>
            <h2 className="text-2xl font-bold text-slate-800">
              {isEs ? `Bienvenido, ${user?.name}` : `Welcome, ${user?.name}`}
            </h2>
            <p className="mt-2">
              {isEs ? "Selecciona un módulo del menú lateral para comenzar." : "Select a module from the sidebar to start."}
            </p>
          </div>
        );
    }
  };

  const isAguas = user?.customTheme === "aguas";

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={`w-64 ${isAguas ? 'bg-cyan-900' : 'bg-slate-900'} text-white flex flex-col shadow-xl z-20 transition-colors duration-500 print:hidden`}>
        <div className={`p-6 ${isAguas ? 'border-cyan-800' : 'border-slate-800'} border-b flex items-center gap-3`}>
          <div className={`w-8 h-8 rounded-lg ${isAguas ? 'bg-gradient-to-br from-cyan-400 to-blue-600' : 'bg-gradient-to-br from-vectoria-primary to-violet-500'} flex items-center justify-center font-bold text-white shadow-lg`}>
            {isAguas ? "A" : "V"}
          </div>
          <span className="font-bold text-xl tracking-tight">
            {isAguas ? "Aguas y Aguas" : "VectorIA"}
          </span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                view === item.id
                  ? "bg-vectoria-primary text-white shadow-lg shadow-vectoria-primary/25"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {isEs ? item.labelEs : item.labelEn}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
              {user?.name?.charAt(0) || "U"}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.company}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700 hover:text-white transition-colors"
          >
            {isEs ? "Cerrar Sesión" : "Sign Out"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden print:h-auto print:overflow-visible">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm z-10 print:hidden">
          <h2 className="text-lg font-semibold text-slate-800">
            {menuItems.find((i) => i.id === view) 
              ? (isEs ? menuItems.find((i) => i.id === view).labelEs : menuItems.find((i) => i.id === view).labelEn)
              : (isEs ? "Panel de Control" : "Dashboard")}
          </h2>
          <div className="flex items-center gap-4">
             {/* Simple lang toggle for dashboard */}
             <button
                onClick={() => { /* Toggle logic should be passed down or handled in context */ }}
                className="text-xs font-medium text-slate-500 hover:text-slate-900"
              >
                {/* Placeholder for lang toggle if needed */}
              </button>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8 print:p-0 print:overflow-visible">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
