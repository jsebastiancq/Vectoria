import React from "react";

export function IntegrityManagement({ lang = "es" }) {
  const isEs = lang === "es";
  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-4">
        {isEs ? "Gestión de Integridad" : "Integrity Management"}
      </h1>
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center py-20">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
          🛡️
        </div>
        <h3 className="text-lg font-medium text-slate-900">
          {isEs ? "Módulo en Construcción" : "Module Under Construction"}
        </h3>
        <p className="text-slate-500 mt-2 max-w-md mx-auto">
          {isEs
            ? "Este módulo permitirá gestionar la integridad mecánica y estructural de los activos bajo estándares API e ISO."
            : "This module will allow managing mechanical and structural integrity of assets under API and ISO standards."}
        </p>
      </div>
    </div>
  );
}
