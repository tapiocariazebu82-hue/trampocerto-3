export default function PagamentoPendente() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900/80 border border-amber-400/60 rounded-2xl p-8 shadow-lg text-center space-y-3">
        <h1 className="text-2xl font-bold text-amber-200">Pagamento pendente ⏳</h1>
        <p className="text-sm text-slate-200">
          Estamos aguardando a confirmação do pagamento pelo provedor. Assim que for aprovado, sua IA será notificada.
        </p>
      </div>
    </main>
  );
}
