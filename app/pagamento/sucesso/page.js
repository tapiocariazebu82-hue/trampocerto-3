export default function PagamentoSucesso() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900/80 border border-emerald-400/60 rounded-2xl p-8 shadow-lg text-center space-y-3">
        <h1 className="text-2xl font-bold text-emerald-200">Pagamento aprovado ✅</h1>
        <p className="text-sm text-slate-200">
          O valor foi recebido pela TrampoCerto e está em ambiente seguro. Assim que o serviço for concluído e aprovado,
          a IA libera o pagamento para o profissional.
        </p>
      </div>
    </main>
  );
}
