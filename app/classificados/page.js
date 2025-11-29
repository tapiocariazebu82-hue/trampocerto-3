import prisma from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ClassificadosPage() {
  const listings = await prisma.listing.findMany({
    orderBy: { createdAt: "desc" },
    include: { owner: true }
  });

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-5xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-emerald-200">Classificados inteligentes</h1>
            <p className="text-sm text-slate-200/90">
              Um OLX turbinado com IA: anúncios mais claros, preços mais assertivos e foco em liquidez real.
            </p>
          </div>
          <Link
            href="/classificados/novo"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 text-sm font-semibold shadow-lg"
          >
            + Criar anúncio com IA
          </Link>
        </div>

        {listings.length === 0 && (
          <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 text-sm text-slate-200/90">
            Nenhum anúncio publicado ainda.
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          {listings.map(listing => (
            <Link
              key={listing.id}
              href={`/classificados/${listing.id}`}
              className="bg-slate-900/80 border border-slate-700 rounded-2xl p-5 shadow-md hover:border-emerald-400/70 hover:shadow-lg transition"
            >
              <div className="flex flex-col gap-1">
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">
                  {listing.type}
                </p>
                <h2 className="text-lg font-semibold text-slate-50">{listing.title}</h2>
                <p className="text-sm text-slate-300 line-clamp-2">{listing.description}</p>
                <p className="text-sm text-emerald-300 mt-1">
                  R$ {listing.price.toFixed(2)}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {listing.city} {listing.state && `• ${listing.state}`}{" "}
                  {listing.owner?.name && `• Anunciante: ${listing.owner.name}`}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
