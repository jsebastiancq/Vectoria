import React, { useState } from "react";
import { AssetProfile } from "./AssetProfile.jsx";

export function AssetManagement({ lang = "es" }) {
  const isEs = lang === "es";
  
  // State for search/filter
  const [assetSearch, setAssetSearch] = useState("");
  const [assetTypeFilter, setAssetTypeFilter] = useState("all");
  const [assetStatusFilter, setAssetStatusFilter] = useState("all");
  const [assetDateFrom, setAssetDateFrom] = useState("");
  const [assetDateTo, setAssetDateTo] = useState("");
  const [assetSortBy, setAssetSortBy] = useState("name");
  const [assetSortDir, setAssetSortDir] = useState("asc");
  const [assetSearchHistory, setAssetSearchHistory] = useState([]);
  
  // State for view (list vs detail)
  const [selectedAssetId, setSelectedAssetId] = useState(null);

  const statusConfig = {
    operational: {
      labelEs: "Operativo",
      labelEn: "Operational",
      dotClass: "bg-emerald-500",
      pillClass: "bg-emerald-50 text-emerald-700 border-emerald-100",
    },
    maintenance: {
      labelEs: "En mantenimiento",
      labelEn: "In maintenance",
      dotClass: "bg-amber-400",
      pillClass: "bg-amber-50 text-amber-800 border-amber-100",
    },
    out_of_service: {
      labelEs: "Fuera de servicio",
      labelEn: "Out of service",
      dotClass: "bg-rose-500",
      pillClass: "bg-rose-50 text-rose-700 border-rose-100",
    },
  };

  const assets = [
    {
      id: "p101",
      nameEs: "Bomba Centrífuga P-101",
      nameEn: "Centrifugal Pump P-101",
      code: "PU-101-A",
      type: "industrial",
      status: "operational",
      acquisitionDate: "2019-05-20",
      lastCheckDate: "2025-11-15",
      categoryEs: "Maquinaria rotativa",
      categoryEn: "Rotating machinery",
      lastCheckSourceEs: "Monitoreo continuo",
      lastCheckSourceEn: "Continuous monitoring",
      statusHistory: [
        { date: "2025-11-15", status: "operational" },
        { date: "2025-08-10", status: "maintenance" },
        { date: "2025-06-01", status: "operational" },
      ],
    },
    {
      id: "ltp-001",
      nameEs: "Laptop Dell XPS 15",
      nameEn: "Dell XPS 15 Laptop",
      code: "IT-LAP-001",
      type: "tech",
      status: "operational",
      acquisitionDate: "2023-02-10",
      lastCheckDate: "2025-11-01",
      categoryEs: "Equipo tecnológico",
      categoryEn: "Tech equipment",
      lastCheckSourceEs: "Inventario IT",
      lastCheckSourceEn: "IT inventory",
      statusHistory: [
        { date: "2025-11-01", status: "operational" },
        { date: "2024-12-10", status: "maintenance" },
      ],
    },
    {
      id: "srv-01",
      nameEs: "Servidor aplicación SCADA",
      nameEn: "SCADA application server",
      code: "IT-SRV-01",
      type: "tech",
      status: "maintenance",
      acquisitionDate: "2020-10-05",
      lastCheckDate: "2025-11-12",
      categoryEs: "Servidor crítico",
      categoryEn: "Critical server",
      lastCheckSourceEs: "Ticket cambio versión",
      lastCheckSourceEn: "Version change ticket",
      statusHistory: [
        { date: "2025-11-12", status: "maintenance" },
        { date: "2025-08-22", status: "operational" },
      ],
    },
    {
      id: "vh-01",
      nameEs: "Camioneta 4x4 mantenimiento campo",
      nameEn: "4x4 maintenance truck",
      code: "VH-01",
      type: "vehicle",
      status: "operational",
      acquisitionDate: "2019-06-20",
      lastCheckDate: "2025-10-30",
      categoryEs: "Vehículo corporativo",
      categoryEn: "Corporate vehicle",
      lastCheckSourceEs: "Checklist pre-operacional",
      lastCheckSourceEn: "Pre-operational checklist",
      statusHistory: [
        { date: "2025-10-30", status: "operational" },
        { date: "2025-05-10", status: "maintenance" },
      ],
    },
    {
      id: "sw-lic-01",
      nameEs: "Licencia CMMS Enterprise",
      nameEn: "CMMS Enterprise license",
      code: "SW-LIC-01",
      type: "digital",
      status: "operational",
      acquisitionDate: "2024-01-01",
      lastCheckDate: "2025-11-05",
      categoryEs: "Activo digital",
      categoryEn: "Digital asset",
      lastCheckSourceEs: "Renovación automática",
      lastCheckSourceEn: "Auto-renewal",
      statusHistory: [
        { date: "2025-11-05", status: "operational" },
        { date: "2025-01-01", status: "operational" },
      ],
    },
    {
      id: "mb-01",
      nameEs: "Banco de trabajo taller mecánico",
      nameEn: "Mechanical workshop bench",
      code: "MB-01",
      type: "office",
      status: "out_of_service",
      acquisitionDate: "2015-09-01",
      lastCheckDate: "2025-10-02",
      categoryEs: "Mobiliario de taller",
      categoryEn: "Workshop furniture",
      lastCheckSourceEs: "Inspección HSE",
      lastCheckSourceEn: "HSE inspection",
      statusHistory: [
        { date: "2025-10-02", status: "out_of_service" },
        { date: "2024-03-15", status: "operational" },
      ],
    },
  ];

  function handleAssetSearchChange(e) {
    setAssetSearch(e.target.value);
  }

  function handleAssetSearchSubmit(e) {
    e.preventDefault();
    const value = assetSearch.trim();
    if (!value) return;
    setAssetSearchHistory((prev) => {
      const without = prev.filter((q) => q.toLowerCase() !== value.toLowerCase());
      const next = [value, ...without];
      return next.slice(0, 5);
    });
  }

  function handleApplySearchFromHistory(query) {
    setAssetSearch(query);
  }

  function toggleSort(column) {
    setAssetSortBy((current) => {
      if (current === column) {
        setAssetSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
        return current;
      }
      setAssetSortDir("asc");
      return column;
    });
  }

  function formatDate(dateStr) {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(lang === "es" ? "es-ES" : "en-US");
  }

  const filteredAndSortedAssets = assets
    .filter((asset) => {
      const query = assetSearch.toLowerCase().trim();
      const name = (lang === "es" ? asset.nameEs : asset.nameEn).toLowerCase();
      const category = (lang === "es" ? asset.categoryEs : asset.categoryEn).toLowerCase();
      const code = asset.code.toLowerCase();
      if (query) {
        const matchesQuery =
          name.includes(query) || code.includes(query) || category.includes(query);
        if (!matchesQuery) return false;
      }
      if (assetTypeFilter !== "all" && asset.type !== assetTypeFilter) return false;
      if (assetStatusFilter !== "all" && asset.status !== assetStatusFilter) return false;
      if (assetDateFrom) {
        if (asset.acquisitionDate < assetDateFrom) return false;
      }
      if (assetDateTo) {
        if (asset.acquisitionDate > assetDateTo) return false;
      }
      return true;
    })
    .sort((a, b) => {
      let aValue;
      let bValue;
      if (assetSortBy === "name") {
        aValue = lang === "es" ? a.nameEs : a.nameEn;
        bValue = lang === "es" ? b.nameEs : b.nameEn;
      } else if (assetSortBy === "status") {
        aValue = a.status;
        bValue = b.status;
      } else {
        aValue = a.acquisitionDate;
        bValue = b.acquisitionDate;
      }
      if (aValue < bValue) return assetSortDir === "asc" ? -1 : 1;
      if (aValue > bValue) return assetSortDir === "asc" ? 1 : -1;
      return 0;
    });

  const totalAssets = assets.length;
  const filteredCount = filteredAndSortedAssets.length;
  const statusTotals = assets.reduce(
    (acc, asset) => {
      acc[asset.status] += 1;
      return acc;
    },
    { operational: 0, maintenance: 0, out_of_service: 0 }
  );

  function exportCsv() {
    const rows = [
      [
        "id",
        "name",
        "code",
        "type",
        "status",
        "acquisitionDate",
        "lastCheckDate",
      ],
      ...filteredAndSortedAssets.map((a) => [
        a.id,
        lang === "es" ? a.nameEs : a.nameEn,
        a.code,
        a.type,
        a.status,
        a.acquisitionDate,
        a.lastCheckDate,
      ]),
    ];
    const csvContent = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `vectoria_activos_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function exportPdf() {
    const win = window.open("", "_blank");
    if (!win) return;
    const title = lang === "es" ? "Listado de activos" : "Asset list";
    const rows = filteredAndSortedAssets
      .map((a) => {
        const name = lang === "es" ? a.nameEs : a.nameEn;
        const statusLabel =
          lang === "es"
            ? statusConfig[a.status].labelEs
            : statusConfig[a.status].labelEn;
        return `<tr>
          <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${name}</td>
          <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${a.code}</td>
          <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${a.type}</td>
          <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${statusLabel}</td>
          <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${formatDate(
            a.acquisitionDate
          )}</td>
        </tr>`;
      })
      .join("");
    win.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <meta charset="utf-8" />
        </head>
        <body style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding:24px; color:#0f172a;">
          <h1 style="font-size:20px; margin-bottom:16px;">${title}</h1>
          <table style="border-collapse: collapse; width: 100%; font-size:12px;">
            <thead>
              <tr>
                <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #cbd5f5;">${
                  lang === "es" ? "Nombre" : "Name"
                }</th>
                <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #cbd5f5;">${
                  lang === "es" ? "Código" : "Code"
                }</th>
                <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #cbd5f5;">${
                  lang === "es" ? "Tipo" : "Type"
                }</th>
                <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #cbd5f5;">${
                  lang === "es" ? "Estado" : "Status"
                }</th>
                <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #cbd5f5;">${
                  lang === "es" ? "Fecha adquisición" : "Acquisition date"
                }</th>
              </tr>
            </thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print();
  }

  // If an asset is selected, show its profile
  if (selectedAssetId === "p101") {
    // Demo: only P-101 has a detailed profile
    return (
      <div className="space-y-4">
         <button 
           onClick={() => setSelectedAssetId(null)}
           className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
         >
           ← {isEs ? "Volver a la lista" : "Back to list"}
         </button>
         <AssetProfile lang={lang} />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6">
      <section
        aria-label={lang === "es" ? "Resumen de activos" : "Assets summary"}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              {lang === "es" ? "Activos del espacio" : "Workspace assets"}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === "es"
                ? `${filteredCount} de ${totalAssets} activos mostrados con los filtros actuales.`
                : `${filteredCount} of ${totalAssets} assets shown with current filters.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 border border-emerald-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>
                {lang === "es" ? "Operativos:" : "Operational:"}{" "}
                {statusTotals.operational}
              </span>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-800 px-3 py-1 border border-amber-100">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>
                {lang === "es" ? "En mantenimiento:" : "In maintenance:"}{" "}
                {statusTotals.maintenance}
              </span>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-rose-50 text-rose-700 px-3 py-1 border border-rose-100">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>
                {lang === "es" ? "Fuera de servicio:" : "Out of service:"}{" "}
                {statusTotals.out_of_service}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex flex-wrap gap-2 text-[11px]">
            <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">
              {lang === "es" ? "Tecnológicos" : "Tech"}
            </span>
            <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">
              {lang === "es" ? "Industriales" : "Industrial"}
            </span>
            <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">
              {lang === "es" ? "Digitales" : "Digital"}
            </span>
            <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">
              {lang === "es" ? "Vehículos" : "Vehicles"}
            </span>
            <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">
              {lang === "es" ? "Mobiliario" : "Furniture"}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 px-3 py-1.5 hover:bg-slate-50"
            >
              <span>CSV</span>
            </button>
            <button
              type="button"
              onClick={exportPdf}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 px-3 py-1.5 hover:bg-slate-50"
            >
              <span>PDF</span>
            </button>
          </div>
        </div>
      </section>
      <section
        aria-label={lang === "es" ? "Búsqueda y filtros" : "Search and filters"}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 flex flex-col gap-4"
      >
        <form
          onSubmit={handleAssetSearchSubmit}
          className="flex flex-col md:flex-row gap-3 md:items-center"
        >
          <div className="flex-1">
            <label
              htmlFor="asset-search"
              className="block text-[11px] font-medium text-slate-600 mb-1"
            >
              {lang === "es"
                ? "Buscar activos por nombre, código o categoría"
                : "Search assets by name, code or category"}
            </label>
            <input
              id="asset-search"
              type="search"
              value={assetSearch}
              onChange={handleAssetSearchChange}
              placeholder={
                lang === "es"
                  ? "Ej. compresor, laptop, vehículo..."
                  : "e.g. compressor, laptop, vehicle..."
              }
              className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60"
            />
          </div>
          <div className="flex gap-2 md:self-end">
            <button
              type="submit"
              className="rounded-full bg-slate-900 text-white text-xs font-semibold px-4 py-2 hover:bg-black"
            >
              {lang === "es" ? "Guardar búsqueda" : "Save search"}
            </button>
            <button
              type="button"
              onClick={() => {
                setAssetSearch("");
                setAssetTypeFilter("all");
                setAssetStatusFilter("all");
                setAssetDateFrom("");
                setAssetDateTo("");
              }}
              className="rounded-full border border-slate-200 text-xs font-semibold text-slate-700 px-4 py-2 hover:bg-slate-50"
            >
              {lang === "es" ? "Limpiar filtros" : "Clear filters"}
            </button>
          </div>
        </form>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              {lang === "es" ? "Tipo de activo" : "Asset type"}
            </label>
            <select
              value={assetTypeFilter}
              onChange={(e) => setAssetTypeFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60"
            >
              <option value="all">
                {lang === "es" ? "Todos los tipos" : "All types"}
              </option>
              <option value="tech">
                {lang === "es" ? "Equipos tecnológicos" : "Tech equipment"}
              </option>
              <option value="industrial">
                {lang === "es" ? "Herramientas industriales" : "Industrial tools"}
              </option>
              <option value="digital">
                {lang === "es" ? "Activos digitales" : "Digital assets"}
              </option>
              <option value="vehicle">
                {lang === "es" ? "Vehículos corporativos" : "Corporate vehicles"}
              </option>
              <option value="office">
                {lang === "es" ? "Mobiliario de oficina" : "Office furniture"}
              </option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              {lang === "es" ? "Estado" : "Status"}
            </label>
            <select
              value={assetStatusFilter}
              onChange={(e) => setAssetStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60"
            >
              <option value="all">
                {lang === "es" ? "Todos los estados" : "All statuses"}
              </option>
              <option value="operational">
                {lang === "es" ? "Operativo" : "Operational"}
              </option>
              <option value="maintenance">
                {lang === "es" ? "En mantenimiento" : "In maintenance"}
              </option>
              <option value="out_of_service">
                {lang === "es" ? "Fuera de servicio" : "Out of service"}
              </option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              {lang === "es" ? "Fecha adquisición desde" : "Acquired from"}
            </label>
            <input
              type="date"
              value={assetDateFrom}
              onChange={(e) => setAssetDateFrom(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              {lang === "es" ? "Fecha adquisición hasta" : "Acquired until"}
            </label>
            <input
              type="date"
              value={assetDateTo}
              onChange={(e) => setAssetDateTo(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-vectoria-primary/60"
            />
          </div>
        </div>
        {assetSearchHistory.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="text-slate-500">
              {lang === "es" ? "Búsquedas recientes:" : "Recent searches:"}
            </span>
            {assetSearchHistory.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleApplySearchFromHistory(q)}
                className="px-2 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </section>
      <div className="flex flex-col gap-4 items-stretch">
        <section className="bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="px-4 pt-4 pb-2 flex items-center justify-between gap-3">
            <h2 className="text-xs font-semibold text-slate-500 tracking-wide">
              {lang === "es" ? "Lista de activos" : "Assets list"}
            </h2>
            <div className="text-[11px] text-slate-500">
              {lang === "es"
                ? "Ordenar clicando en el encabezado de columna"
                : "Sort by clicking column headers"}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs">
              <thead className="bg-slate-50 border-t border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-2">
                    <button
                      type="button"
                      onClick={() => toggleSort("name")}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600"
                    >
                      {lang === "es" ? "Activo" : "Asset"}
                    </button>
                  </th>
                  <th className="text-left px-4 py-2 text-[11px] font-semibold text-slate-600">
                    {lang === "es" ? "Tipo" : "Type"}
                  </th>
                  <th className="text-left px-4 py-2">
                    <button
                      type="button"
                      onClick={() => toggleSort("status")}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600"
                    >
                      {lang === "es" ? "Estado" : "Status"}
                    </button>
                  </th>
                  <th className="text-left px-4 py-2">
                    <button
                      type="button"
                      onClick={() => toggleSort("acquisitionDate")}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600"
                    >
                      {lang === "es" ? "Adquisición" : "Acquisition"}
                    </button>
                  </th>
                  <th className="text-left px-4 py-2 text-[11px] font-semibold text-slate-600">
                    {lang === "es" ? "Último chequeo" : "Last check"}
                  </th>
                  <th className="text-right px-4 py-2 text-[11px] font-semibold text-slate-600">
                    {lang === "es" ? "Acciones" : "Actions"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedAssets.map((asset) => (
                  <tr
                    key={asset.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">
                        {lang === "es" ? asset.nameEs : asset.nameEn}
                      </div>
                      <div className="text-[10px] text-slate-500">{asset.code}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {lang === "es" ? asset.categoryEs : asset.categoryEn}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium border ${
                          statusConfig[asset.status].pillClass
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            statusConfig[asset.status].dotClass
                          }`}
                        />
                        {lang === "es"
                          ? statusConfig[asset.status].labelEs
                          : statusConfig[asset.status].labelEn}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatDate(asset.acquisitionDate)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-900">
                        {formatDate(asset.lastCheckDate)}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {lang === "es"
                          ? asset.lastCheckSourceEs
                          : asset.lastCheckSourceEn}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setSelectedAssetId(asset.id)}
                        className="text-vectoria-primary font-medium hover:text-violet-900"
                      >
                        {lang === "es" ? "Ver detalle" : "View details"}
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredAndSortedAssets.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                      {lang === "es"
                        ? "No se encontraron activos con los filtros actuales."
                        : "No assets found with current filters."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-slate-200 flex items-center justify-between">
            <div className="text-[11px] text-slate-500">
              {lang === "es"
                ? `Mostrando 1-${filteredCount} de ${filteredCount}`
                : `Showing 1-${filteredCount} of ${filteredCount}`}
            </div>
            <div className="flex gap-2">
              <button
                disabled
                className="px-2 py-1 rounded border border-slate-200 text-[10px] text-slate-400 cursor-not-allowed"
              >
                {lang === "es" ? "Anterior" : "Previous"}
              </button>
              <button
                disabled
                className="px-2 py-1 rounded border border-slate-200 text-[10px] text-slate-400 cursor-not-allowed"
              >
                {lang === "es" ? "Siguiente" : "Next"}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
