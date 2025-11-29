import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-5xl w-full text-center space-y-10">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-300 via-amber-300 to-fuchsia-300 drop-shadow-md">
            TRAMPOCERTO 3.0
          </span>
        </h1>
        <p className="text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto">
          A fusão definitiva entre GetNinjas, OLX e uma IA que comanda tudo: serviços, classificados e pagamentos em um único painel.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-4">
          <Link href="/auth/cliente" className="px-8 py-3 rounded-full bg-violet-600 hover:bg-violet-500 shadow-glow text-lg font-semibold">
            Sou Cliente
          </Link>
          <Link href="/auth/trabalhador" className="px-8 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-semibold shadow-lg text-lg">
            Sou Profissional
          </Link>
          <Link href="/classificados" className="px-8 py-3 rounded-full border border-emerald-400/60 hover:bg-emerald-500/10 text-emerald-200 text-lg">
            Ver Classificados (tipo OLX)
          </Link>
        </div>
      </div>
    </main>
  );
}
