import React, { useState } from 'react';

export function SmartAnalysis({ lang = "es" }) {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const isEs = lang === "es";

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setAnalyzing(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Error en el análisis');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      // Fallback simulation if backend is offline (for demo purposes)
      const mockResult = {
          summary: isEs ? "Simulación: El backend no respondió, pero así se vería el resultado." : "Simulation: Backend unreachable.",
          alerts: [
              { id: "1", level: "warning", message: isEs ? "Posible fallo en rodamiento detectado en pág 3." : "Possible bearing failure detected on pg 3." }
          ],
          recommendations: [
              { id: "1", type: "maintenance", title: isEs ? "Revisar lubricación" : "Check lubrication", description: isEs ? "Programar revisión en próximas 24h." : "Schedule check within 24h.", priority: "high" }
          ]
      };
      setResult(mockResult);
      setError(isEs ? "Modo demostración (Backend no conectado)" : "Demo mode (Backend offline)");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          {isEs ? "Análisis Inteligente de Documentos" : "Intelligent Document Analysis"}
        </h3>
        
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <input 
            type="file" 
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-emerald-50 file:text-emerald-700
              hover:file:bg-emerald-100
            "
          />
          <button
            onClick={handleAnalyze}
            disabled={!file || analyzing}
            className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
              !file || analyzing 
                ? "bg-slate-200 text-slate-400 cursor-not-allowed" 
                : "bg-emerald-500 text-white hover:bg-emerald-600 shadow-md shadow-emerald-200"
            }`}
          >
            {analyzing ? (isEs ? "Analizando..." : "Analyzing...") : (isEs ? "Analizar Documento" : "Analyze Document")}
          </button>
        </div>
        {error && (
             <p className="mt-3 text-xs text-amber-600">
                 {error}
             </p>
        )}
      </div>

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
          
          {/* Summary */}
          <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-900 text-sm flex gap-3">
             <div className="shrink-0 mt-0.5">
                <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
             <div>
                <span className="font-semibold block mb-1">VectorIA Insight</span>
                {result.summary}
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Alerts */}
            <div>
              <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                {isEs ? "Alertas Detectadas" : "Detected Alerts"}
              </h4>
              {result.alerts.length === 0 ? (
                <p className="text-sm text-slate-400 italic">{isEs ? "No se encontraron alertas." : "No alerts found."}</p>
              ) : (
                <div className="space-y-3">
                  {result.alerts.map((alert, idx) => (
                    <div key={idx} className={`p-4 rounded-xl border-l-4 ${
                      alert.level === 'critical' ? 'bg-rose-50 border-rose-500 text-rose-900' :
                      alert.level === 'warning' ? 'bg-amber-50 border-amber-500 text-amber-900' :
                      'bg-blue-50 border-blue-500 text-blue-900'
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">
                           {alert.level === 'warning' && (
                             <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                           )}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{alert.message}</p>
                          <p className="text-xs opacity-70 mt-1">{new Date().toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recommendations */}
            <div>
              <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                {isEs ? "Recomendaciones" : "Recommendations"}
              </h4>
              {result.recommendations.length === 0 ? (
                <p className="text-sm text-slate-400 italic">{isEs ? "No hay recomendaciones." : "No recommendations."}</p>
              ) : (
                <div className="space-y-3">
                  {result.recommendations.map((rec, idx) => (
                    <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${
                          rec.type === 'maintenance' ? 'bg-purple-100 text-purple-700' :
                          rec.type === 'safety' ? 'bg-orange-100 text-orange-700' :
                          'bg-emerald-100 text-emerald-700'
                        }`}>
                          {rec.type}
                        </span>
                        {rec.priority === 'high' && (
                           <span className="text-[10px] font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                             {isEs ? "ALTA PRIORIDAD" : "HIGH PRIORITY"}
                           </span>
                        )}
                      </div>
                      <h5 className="font-semibold text-slate-800 text-sm mb-1">{rec.title}</h5>
                      <p className="text-sm text-slate-600">{rec.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
