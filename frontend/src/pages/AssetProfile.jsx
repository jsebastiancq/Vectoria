import React, { useState } from "react";
import { SmartAnalysis } from "../components/SmartAnalysis";

export function AssetProfile({ lang = "es", compact = false }) {
  const isEs = lang === "es";
  const [activeTab, setActiveTab] = useState("general");
  return (
    <div className={`max-w-5xl w-full bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden grid grid-cols-1 ${
      !compact ? "lg:grid-cols-3" : ""
    }`}>
      <div className={`${!compact ? "lg:col-span-1" : ""} relative bg-slate-900`}>
        <div className="absolute inset-0 bg-gradient-to-br from-vectoria-primary to-slate-900 opacity-80" />
        <div className="relative h-full flex flex-col justify-between p-6 text-slate-50">
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/40 mb-3">
              {isEs ? "Operativo" : "Online"}
            </span>
            <h1 className="text-2xl font-semibold tracking-tight">
              {isEs
                ? "Bomba Centrífuga P-101"
                : "Centrifugal Pump P-101"}
            </h1>
            <p className="mt-2 text-sm text-slate-200/80">
              {isEs
                ? "Unidad crítica de bombeo en sistema de alimentación. Monitoreada por VectorIA para anticipar cavitación y fallos de rodamientos."
                : "Critical pumping unit in feed system. Monitored by VectorIA to anticipate cavitation and bearing failures."}
            </p>
            <div className="mt-4 rounded-2xl overflow-hidden border border-slate-700/40 bg-black/30">
              <img
                src="/assets/bomba.jpg"
                alt={isEs ? "Foto de la bomba" : "Photo of the pump"}
                className="w-full h-40 object-cover"
              />
            </div>
          </div>
          <div className="mt-6">
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-slate-400">
                  {isEs ? "Unidad de negocio" : "Business Unit"}
                </dt>
                <dd className="font-medium">
                  Upstream Andes
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">
                  {isEs ? "Sitio" : "Site"}
                </dt>
                <dd className="font-medium">
                  Planta Cusiana
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">
                  {isEs ? "Ubicación funcional" : "Functional Location"}
                </dt>
                <dd className="font-medium">
                  FL-02-FEED-SYSTEM
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">
                  {isEs ? "Tag de equipo" : "Equipment Tag"}
                </dt>
                <dd className="font-medium">
                  PU-101-A
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
      <div className={`${!compact ? "lg:col-span-2" : ""} flex flex-col`}>
        <div className="border-b border-slate-100 px-6 pt-4 flex items-center justify-between">
          <div className="inline-flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-vectoria-primarySoft text-vectoria-primary text-xs font-semibold">
              V
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                {isEs ? "Grafo de Activos VectorIA" : "VectorIA Asset Graph"}
              </p>
              <p className="text-sm text-slate-500">
                {isEs
                  ? "Biografía técnica y bitácora vectorial del activo"
                  : "Technical biography and vectorial log of the asset"}
              </p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-4 flex items-center gap-4 border-b border-slate-100">
          <button 
            onClick={() => setActiveTab("general")}
            className={`px-3 py-2 text-xs font-semibold rounded-full transition-colors ${
              activeTab === "general" 
                ? "bg-vectoria-primarySoft text-vectoria-primary" 
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            {isEs ? "Biografía técnica" : "Technical biography"}
          </button>
          <button 
            onClick={() => setActiveTab("analysis")}
            className={`px-3 py-2 text-xs font-semibold rounded-full transition-colors ${
              activeTab === "analysis" 
                ? "bg-vectoria-primarySoft text-vectoria-primary" 
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            {isEs ? "Análisis Inteligente" : "Smart Analysis"}
          </button>
        </div>
        <div className="flex-1 px-6 py-4 space-y-6 overflow-y-auto">
          {activeTab === "general" ? (
          <>
          <section>
            <h2 className="text-xs font-semibold text-slate-500 tracking-wide mb-2">
              {isEs ? "Estructura ISO 14224" : "ISO 14224 structure"}
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-slate-400">
                  {isEs ? "Elemento mantenible" : "Maintainable Item"}
                </dt>
                <dd className="font-medium text-slate-800">
                  {isEs
                    ? "MI-01 Rodamiento radial etapa 2"
                    : "MI-01 Stage 2 radial bearing"}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">
                  {isEs ? "Subsistema" : "Subsystem"}
                </dt>
                <dd className="font-medium text-slate-800">
                  Train A rotor assembly
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">
                  {isEs ? "Fabricante" : "Manufacturer"}
                </dt>
                <dd className="font-medium text-slate-800">
                  Siemens Energy
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">
                  {isEs ? "Modelo" : "Model"}
                </dt>
                <dd className="font-medium text-slate-800">
                  STC-GV 4
                </dd>
              </div>
            </dl>
          </section>
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xs font-semibold text-slate-500 tracking-wide">
                {isEs ? "Repositorio Digital" : "Digital Repository"}
              </h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">
                3 {isEs ? "archivos" : "files"}
              </span>
            </div>
            
            <div className="bg-slate-50/50 rounded-2xl border border-slate-200 overflow-hidden">
              {/* Existing Files List */}
              <div className="divide-y divide-slate-100">
                {[
                  { name: "Manual_Operacion_V2.pdf", size: "2.4 MB", type: "pdf", date: "12 Oct 2024", uploader: "Ing. Juan Perez" },
                  { name: "Plano_PID_A103.dwg", size: "5.1 MB", type: "cad", date: "05 Nov 2024", uploader: "Arq. Maria Silva" },
                  { name: "Historial_Mtto_2024.xlsx", size: "840 KB", type: "xls", date: "15 Ene 2025", uploader: "System Auto" }
                ].map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-white hover:shadow-sm transition-all group">
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded-xl ${
                        file.type === 'pdf' ? 'bg-rose-50 text-rose-500' : 
                        file.type === 'cad' ? 'bg-blue-50 text-blue-500' : 'bg-emerald-50 text-emerald-500'
                      }`}>
                         {file.type === 'pdf' && (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                             <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" />
                             <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
                           </svg>
                         )}
                         {file.type === 'cad' && (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                             <path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clipRule="evenodd" />
                           </svg>
                         )}
                         {file.type === 'xls' && (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                             <path fillRule="evenodd" d="M3 3a2 2 0 012-2h14a2 2 0 012 2v18a2 2 0 01-2 2H5a2 2 0 01-2-2V3zm6.22 5.03a.75.75 0 00-1.06 1.06l2.22 2.22-2.22 2.22a.75.75 0 101.06 1.06l2.22-2.22 2.22 2.22a.75.75 0 101.06-1.06l-2.22-2.22 2.22-2.22a.75.75 0 00-1.06-1.06l-2.22 2.22-2.22-2.22z" clipRule="evenodd" />
                           </svg>
                         )}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-800 group-hover:text-vectoria-primary transition-colors">{file.name}</h4>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-slate-500 font-mono">{file.size}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className="text-xs text-slate-500">{file.date}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-5.5-2.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM10 12a5.99 5.99 0 00-4.793 2.39A9.948 9.948 0 0010 18c2.695 0 5.13-1.07 6.793-2.61A5.99 5.99 0 0010 12z" clipRule="evenodd" />
                            </svg>
                            {file.uploader}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-vectoria-primary hover:bg-violet-50 rounded-lg transition-colors" title={isEs ? "Descargar" : "Download"}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                          <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
                          <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
                        </svg>
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title={isEs ? "Eliminar" : "Delete"}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                          <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Upload Action */}
              <div className="border-t border-slate-100 bg-slate-50 p-4 hover:bg-slate-100 transition-colors cursor-pointer group">
                <div className="flex items-center justify-center gap-3 text-slate-500 group-hover:text-vectoria-primary transition-colors">
                  <div className="p-2 rounded-full bg-white border border-dashed border-slate-300 group-hover:border-vectoria-primary group-hover:scale-110 transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium">
                    {isEs ? "Adjuntar nuevo archivo o arrastrar aquí" : "Attach new file or drag here"}
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section>
            <h2 className="text-xs font-semibold text-slate-500 tracking-wide mb-2">
              {isEs ? "Modos de fallo monitoreados" : "Monitored failure modes"}
            </h2>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start justify-between gap-4 border border-slate-100 rounded-xl px-3 py-2">
                <div>
                  <p className="font-medium text-slate-800">
                    {isEs
                      ? "FM-01 Incremento progresivo de vibración radial"
                      : "FM-01 Progressive increase in radial vibration"}
                  </p>
                  <p className="text-xs text-slate-500">
                    {isEs
                      ? "Detectado vía espectro FFT y tendencia RMS."
                      : "Detected via FFT spectrum and RMS trend."}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-amber-100 text-amber-800">
                  {isEs ? "Riesgo medio" : "Medium risk"}
                </span>
              </li>
              <li className="flex items-start justify-between gap-4 border border-slate-100 rounded-xl px-3 py-2">
                <div>
                  <p className="font-medium text-slate-800">
                    {isEs
                      ? "FM-02 Temperatura anómala en cojinete"
                      : "FM-02 Abnormal bearing temperature"}
                  </p>
                  <p className="text-xs text-slate-500">
                    {isEs
                      ? "Cruce de umbral dinámico basado en patrón histórico."
                      : "Crossing of dynamic threshold based on historical pattern."}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-red-100 text-red-700">
                  {isEs ? "Riesgo alto" : "High risk"}
                </span>
              </li>
            </ul>
          </section>
          <section>
            <h2 className="text-xs font-semibold text-slate-500 tracking-wide mb-2">
              {isEs ? "Bitácora vectorial" : "Vectorial log"}
            </h2>
            <ol className="space-y-3 text-sm">
              <li className="flex gap-3">
                <div className="mt-1 h-6 w-6 rounded-full bg-vectoria-primarySoft flex items-center justify-center text-[10px] font-semibold text-vectoria-primary">
                  IA
                </div>
                <div>
                  <p className="font-medium text-slate-800">
                    {isEs
                      ? "VectorIA recomienda inspección de rodamiento en próxima ventana de parada corta."
                      : "VectorIA recommends bearing inspection in the next short-stop window."}
                  </p>
                  <p className="text-xs text-slate-500">
                    {isEs
                      ? "Basado en patrón combinado de vibración y temperatura vs manual OEM sección 5.3."
                      : "Based on combined vibration and temperature pattern versus OEM manual section 5.3."}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {isEs
                      ? "Hace 2 horas · origen: agente RAG"
                      : "2 hours ago · source: RAG agent"}
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="mt-1 h-6 w-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-semibold">
                  MH
                </div>
                <div>
                  <p className="font-medium text-slate-800">
                    {isEs
                      ? "Mantenimiento confirma ruido anómalo en etapa 2 durante inspección en marcha."
                      : "Maintenance confirms abnormal noise in stage 2 during running inspection."}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {isEs
                      ? "Hace 1 hora · origen: bitácora de turno"
                      : "1 hour ago · source: shift log"}
                  </p>
                </div>
              </li>
            </ol>
          </section>
          <section>
            <h2 className="text-xs font-semibold text-slate-500 tracking-wide mb-2">
              {isEs
                ? "Recomendaciones de Vectoria para el activo basado en el análisis vectorial"
                : "Vectoria recommendations for the asset based on vector analysis"}
            </h2>
            <div className="bg-gradient-to-br from-vectoria-primarySoft/30 to-purple-50/50 rounded-xl p-4 border border-vectoria-primarySoft/50">
              <div className="flex gap-3">
                <div className="mt-0.5 h-8 w-8 rounded-full bg-vectoria-primary text-white flex items-center justify-center shrink-0 shadow-md shadow-vectoria-primary/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-vectoria-primary mb-1">
                    {isEs ? "Análisis completado" : "Analysis completed"}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {isEs
                      ? "Se ha detectado una correlación atípica entre la vibración del eje X y la temperatura del aceite. Se recomienda verificar la alineación del acople y el estado del lubricante en las próximas 48 horas para prevenir desgaste prematuro."
                      : "An atypical correlation has been detected between X-axis vibration and oil temperature. It is recommended to check coupling alignment and lubricant condition within the next 48 hours to prevent premature wear."}
                  </p>
                </div>
              </div>
            </div>
          </section>
          </>
          ) : (
            <SmartAnalysis lang={lang} />
          )}
        </div>
      </div>
    </div>
  );
}
