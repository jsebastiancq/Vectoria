import React from "react";

export function WorkOrderManagement({ lang = "es" }) {
  const isEs = lang === "es";

  const workOrders = [
    { id: "WO-2025-001", title: "Mantenimiento Preventivo Compresor A-103", priority: "High", status: "In Progress", assignee: "Juan Pérez" },
    { id: "WO-2025-002", title: "Inspección de Seguridad Taller 1", priority: "Medium", status: "Open", assignee: "Ana López" },
    { id: "WO-2025-003", title: "Reparación de Fuga en Tubería B", priority: "Critical", status: "Pending", assignee: "Carlos Ruiz" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isEs ? "Órdenes de Trabajo" : "Work Orders"}
          </h2>
          <p className="text-slate-500 text-sm">
            {isEs ? "Gestiona, asigna y rastrea el mantenimiento." : "Manage, assign, and track maintenance."}
          </p>
        </div>
        <button className="bg-vectoria-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-violet-900 transition-colors">
          {isEs ? "+ Crear Orden" : "+ Create Work Order"}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-900">ID</th>
              <th className="px-6 py-4 font-semibold text-slate-900">{isEs ? "Título" : "Title"}</th>
              <th className="px-6 py-4 font-semibold text-slate-900">{isEs ? "Prioridad" : "Priority"}</th>
              <th className="px-6 py-4 font-semibold text-slate-900">{isEs ? "Estado" : "Status"}</th>
              <th className="px-6 py-4 font-semibold text-slate-900">{isEs ? "Asignado a" : "Assigned To"}</th>
              <th className="px-6 py-4 font-semibold text-slate-900"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {workOrders.map((wo) => (
              <tr key={wo.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">{wo.id}</td>
                <td className="px-6 py-4">{wo.title}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    wo.priority === "Critical" ? "bg-rose-100 text-rose-700" :
                    wo.priority === "High" ? "bg-orange-100 text-orange-700" :
                    "bg-blue-100 text-blue-700"
                  }`}>
                    {wo.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      wo.status === "In Progress" ? "bg-emerald-500" : "bg-slate-400"
                    }`} />
                    {wo.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                    {wo.assignee.charAt(0)}
                  </div>
                  {wo.assignee}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-vectoria-primary hover:text-violet-900 font-medium text-xs">
                    {isEs ? "Ver" : "View"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
