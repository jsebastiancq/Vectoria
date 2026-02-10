import React, { useState } from "react";

export function Login({ onLogin, lang = "es" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check for specific Aguas y Aguas credentials
    if (email === "aguasyaguas" && password === "aguas2026") {
      onLogin({ 
        email: "aguasyaguas@vectoria.ai", 
        name: "Aguas y Aguas", 
        company: "Aguas y Aguas",
        role: "admin",
        customTheme: "aguas" // We can use this to customize the dashboard
      });
      return;
    }

    // Simulate authentication - accept any credentials
    if (email && password) {
      onLogin({ email, name: "Usuario Demo", company: "Empresa Demo" });
    }
  };

  const isEs = lang === "es";

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
        {isEs ? "Ingreso a la Plataforma" : "Platform Login"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {isEs ? "Usuario o Correo" : "Username or Email"}
          </label>
          <input
            type="text"
            required
            className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-vectoria-primary focus:border-transparent outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="demo@vectoria.ai"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {isEs ? "Contraseña" : "Password"}
          </label>
          <input
            type="password"
            required
            className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-vectoria-primary focus:border-transparent outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-vectoria-primary text-white font-semibold hover:bg-violet-900 transition-colors shadow-lg shadow-violet-200"
        >
          {isEs ? "Ingresar" : "Sign In"}
        </button>
      </form>
      <p className="mt-4 text-center text-xs text-slate-500">
        {isEs
          ? "Modo Demo: Ingresa con cualquier correo y contraseña."
          : "Demo Mode: Sign in with any email and password."}
      </p>
    </div>
  );
}
