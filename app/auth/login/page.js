"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setErro("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: senha })
      });
      const data = await res.json();
      if (!res.ok) setErro(data.error || "Erro ao entrar");
      else window.location.href = "/dashboard";
    } catch {
      setErro("Falha na conexão com o servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900/80 border border-violet-500/40 rounded-2xl p-8 shadow-glow">
        <h1 className="text-2xl font-bold mb-2">Entrar na TrampoCerto</h1>
        <p className="text-sm text-slate-300 mb-6">
          Acesse sua conta para gerenciar serviços, classificados e sua carteira inteligente.
        </p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">E-mail</label>
            <input
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Senha</label>
            <input
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              type="password"
              required
            />
          </div>
          {erro && <p className="text-sm text-red-400 mt-1">{erro}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 font-semibold shadow-glow disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </main>
  );
}
