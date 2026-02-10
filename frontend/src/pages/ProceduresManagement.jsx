import React from "react";

export function ProceduresManagement({ lang = "es" }) {
  const isEs = lang === "es";

  const procedures = [
    { id: "SOP-001", title: "Inspección Pre-Operacional Compresores", type: "Checklist", items: 12 },
    { id: "SOP-002", title: "Protocolo de Bloqueo y Etiquetado (LOTO)", type: "Safety", items: 8 },
    { id: "SOP-003", title: "Mantenimiento Mensual Generadores", type: "Procedure", items: 25 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isEs ? "Procedimientos Digitales" : "Digital Procedures"}
          </h2>
          <p className="text-slate-500 text-sm">
            {isEs ? "Estandariza operaciones con listas de verificación y SOPs." : "Standardize operations with checklists and SOPs."}
          </p>
        </div>
        <button className="bg-vectoria-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-violet-900 transition-colors">
          {isEs ? "+ Nuevo Procedimiento" : "+ New Procedure"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {procedures.map((proc) => (
          <div key={proc.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                {proc.type}
              </span>
              <button className="text-slate-400 hover:text-slate-600">•••</button>
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">{proc.title}</h3>
            <p className="text-sm text-slate-500 mb-4">{proc.id} • {proc.items} {isEs ? "pasos" : "steps"}</p>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-3/4" />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="text-emerald-600 font-medium">{isEs ? "75% Completado" : "75% Completion"}</span>
              <button className="text-vectoria-primary hover:underline">{isEs ? "Iniciar" : "Start"}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
