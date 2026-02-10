import React from "react";

export function InventoryManagement({ lang = "es" }) {
  const isEs = lang === "es";

  const parts = [
    { id: "P-1001", name: "Filtro de Aceite Industrial", stock: 15, min: 5, status: "OK" },
    { id: "P-1002", name: "Rodamiento SKF 6204", stock: 3, min: 10, status: "Low Stock" },
    { id: "P-1003", name: "Correa de Transmisión V", stock: 8, min: 8, status: "Warning" },
    { id: "P-1004", name: "Válvula Solenoide 24V", stock: 0, min: 2, status: "Out of Stock" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isEs ? "Inventario y Partes" : "Inventory & Parts"}
          </h2>
          <p className="text-slate-500 text-sm">
            {isEs ? "Control de stock, alertas y reabastecimiento." : "Stock control, alerts, and replenishment."}
          </p>
        </div>
        <button className="bg-vectoria-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-violet-900 transition-colors">
          {isEs ? "+ Agregar Parte" : "+ Add Part"}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-900">SKU</th>
              <th className="px-6 py-4 font-semibold text-slate-900">{isEs ? "Nombre" : "Name"}</th>
              <th className="px-6 py-4 font-semibold text-slate-900 text-center">Stock</th>
              <th className="px-6 py-4 font-semibold text-slate-900 text-center">Min</th>
              <th className="px-6 py-4 font-semibold text-slate-900">{isEs ? "Estado" : "Status"}</th>
              <th className="px-6 py-4 font-semibold text-slate-900"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {parts.map((part) => (
              <tr key={part.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">{part.id}</td>
                <td className="px-6 py-4">{part.name}</td>
                <td className="px-6 py-4 text-center font-mono">{part.stock}</td>
                <td className="px-6 py-4 text-center font-mono text-slate-400">{part.min}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    part.status === "Out of Stock" ? "bg-rose-100 text-rose-700" :
                    part.status === "Low Stock" ? "bg-orange-100 text-orange-700" :
                    part.status === "Warning" ? "bg-amber-100 text-amber-700" :
                    "bg-emerald-100 text-emerald-700"
                  }`}>
                    {part.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-vectoria-primary">
                    ✏️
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
