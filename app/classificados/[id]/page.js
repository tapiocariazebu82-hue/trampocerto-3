import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ListingPage({ params }) {
  const listing = await prisma.listing.findUnique({
    where: { id: params.id },
    include: { owner: true }
  });

  if (!listing) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <p className="text-slate-200">Anúncio não encontrado.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="max-w-2xl w-full bg-slate-900/80 border border-slate-700 rounded-2xl p-8 shadow-lg space-y-4">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">
          {listing.type} • {listing.category}
        </p>
        <h1 className="text-2xl font-bold text-slate-50">{listing.title}</h1>
        <p className="text-sm text-slate-200 whitespace-pre-line">{listing.description}</p>
        <p className="text-xl font-semibold text-emerald-300">
          R$ {listing.price.toFixed(2)}
        </p>
        <p className="text-xs text-slate-400">
          {listing.city} {listing.state && `• ${listing.state}`}
        </p>
        {listing.owner && (
          <p className="text-xs text-slate-400">
            Anunciante: {listing.owner.name} ({listing.owner.email})
          </p>
        )}
        <p className="text-xs text-slate-500 mt-4">
          A IA da TrampoCerto monitora este anúncio para reduzir golpes e priorizar negociações sérias.
        </p>
      </div>
    </main>
  );
}
