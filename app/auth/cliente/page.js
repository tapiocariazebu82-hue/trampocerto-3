"use client";

import { useState } from "react";

export default function ClienteRegisterPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [ok, setOk] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErro("");
    setOk(false);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nome, email, password: senha, role: "CLIENT" })
      });
      const data = await res.json();
      if (!res.ok) setErro(data.error || "Erro ao cadastrar");
      else {
        setOk(true);
        setNome(""); setEmail(""); setSenha("");
      }
    } catch {
      setErro("Falha na conexão com o servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900/80 border border-emerald-400/40 rounded-2xl p-8 shadow-lg">
        <h1 className="text-2xl font-bold mb-2 text-emerald-200">Criar conta de Cliente</h1>
        <p className="text-sm text-slate-300 mb-6">
          Publique tarefas, contrate profissionais e anuncie veículos e imóveis com segurança.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Nome completo</label>
            <input
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
              value={nome}
              onChange={e => setNome(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">E-mail</label>
            <input
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Senha</label>
            <input
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              type="password"
              required
            />
          </div>
          {erro && <p className="text-sm text-red-400 mt-1">{erro}</p>}
          {ok && <p className="text-sm text-emerald-300 mt-1">Conta criada com sucesso. Agora é só entrar.</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 font-semibold shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Criando conta..." : "Criar conta"}
          </button>
        </form>
      </div>
    </main>
  );
}
