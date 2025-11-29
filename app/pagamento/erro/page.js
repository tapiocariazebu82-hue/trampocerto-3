export default function PagamentoErro() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900/80 border border-red-400/60 rounded-2xl p-8 shadow-lg text-center space-y-3">
        <h1 className="text-2xl font-bold text-red-200">Pagamento não concluído ❌</h1>
        <p className="text-sm text-slate-200">
          Ocorreu um problema ao processar o pagamento. Tente novamente ou utilize outro método de pagamento.
        </p>
      </div>
    </main>
  );
}
