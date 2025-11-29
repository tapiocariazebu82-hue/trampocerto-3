"use client";

import { useState } from "react";

export default function NewListingPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Veículos");
  const [type, setType] = useState("VEICULO");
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
      const res = await fetch("/api/classificados/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price: parseFloat(price),
          category,
          type,
          city,
          state
        })
      });
      const data = await res.json();
      if (!res.ok) setErro(data.error || "Erro ao criar anúncio");
      else {
        setMsg("Anúncio criado com sucesso. Sua IA já está posicionando você para receber contatos.");
        setTitle("");
        setDescription("");
        setPrice("");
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
      <div className="max-w-2xl w-full bg-slate-900/80 border border-emerald-400/50 rounded-2xl p-8 shadow-lg">
        <h1 className="text-2xl font-bold mb-2 text-emerald-100">Novo anúncio com IA</h1>
        <p className="text-sm text-slate-300 mb-6">
          A IA da TrampoCerto vai ajudar seu anúncio a ser mais claro, atrativo e com maior chance de fechar negócio.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Título do anúncio</label>
            <input
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Descrição</label>
            <textarea
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm h-28 focus:outline-none focus:border-emerald-400"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Categoria</label>
              <select
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option>Veículos</option>
                <option>Imóveis</option>
                <option>Serviços</option>
                <option>Eletrônicos</option>
                <option>Outros</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Tipo</label>
              <select
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
                value={type}
                onChange={e => setType(e.target.value)}
              >
                <option value="VEICULO">Veículo</option>
                <option value="IMOVEL">Imóvel</option>
                <option value="SERVICO">Serviço</option>
                <option value="ELETRONICO">Eletrônico</option>
                <option value="OUTROS">Outros</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Preço (R$)</label>
              <input
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
                value={price}
                onChange={e => setPrice(e.target.value)}
                type="number"
                step="0.01"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Cidade</label>
              <input
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
                value={city}
                onChange={e => setCity(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">Estado</label>
            <input
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"
              value={state}
              onChange={e => setState(e.target.value)}
            />
          </div>
          {erro && <p className="text-sm text-red-400">{erro}</p>}
          {msg && <p className="text-sm text-emerald-300">{msg}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 font-semibold shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Criando anúncio..." : "Criar anúncio com IA"}
          </button>
        </form>
      </div>
    </main>
  );
}
