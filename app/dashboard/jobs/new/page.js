"use client";

import { useState } from "react";

export default function NewJobPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Reformas");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [erro, setErro] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    setErro("");

    try {
      const res = await fetch("/api/jobs/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          category,
          budgetMin: parseFloat(budgetMin),
          budgetMax: parseFloat(budgetMax),
          city,
          state
        })
      });
      const data = await res.json();
      if (!res.ok) setErro(data.error || "Erro ao criar vaga");
      else {
        setMsg("Vaga criada com sucesso. Sua IA já está procurando o profissional ideal.");
        setTitle("");
        setDescription("");
        setBudgetMin("");
        setBudgetMax("");
        setCity("");
        setState("");
      }
    } catch {
      setErro("Falha na conexão com o servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="max-w-2xl w-full bg-slate-900/80 border border-violet-400/50 rounded-2xl p-8 shadow-glow">
        <h1 className="text-2xl font-bold mb-2 text-violet-100">Nova vaga com IA</h1>
        <p className="text-sm text-slate-300 mb-6">
          Descreva o serviço que você precisa e deixe a IA da TrampoCerto recomendar profissionais confiáveis para você.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Título da vaga</label>
            <input
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Descrição detalhada</label>
            <textarea
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm h-28 focus:outline-none focus:border-violet-400"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Categoria</label>
              <select
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option>Reformas</option>
                <option>Limpeza</option>
                <option>Elétrica</option>
                <option>Informática</option>
                <option>Fretes</option>
                <option>Outros</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm mb-1">Orçamento mínimo (R$)</label>
                <input
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
                  value={budgetMin}
                  onChange={e => setBudgetMin(e.target.value)}
                  type="number"
                  step="0.01"
                  required
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Orçamento máximo (R$)</label>
                <input
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
                  value={budgetMax}
                  onChange={e => setBudgetMax(e.target.value)}
                  type="number"
                  step="0.01"
                  required
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Cidade</label>
              <input
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
                value={city}
                onChange={e => setCity(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Estado</label>
              <input
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
                value={state}
                onChange={e => setState(e.target.value)}
              />
            </div>
          </div>
          {erro && <p className="text-sm text-red-400">{erro}</p>}
          {msg && <p className="text-sm text-emerald-300">{msg}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full py-2 rounded-lg bg-violet-600 hover:bg-violet-500 font-semibold shadow-glow disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Criando vaga..." : "Criar vaga com IA"}
          </button>
        </form>
      </div>
    </main>
  );
}
