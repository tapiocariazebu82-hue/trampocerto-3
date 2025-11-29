import prisma from "@/lib/prisma";
import { getUserFromCookies } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function JobsListPage() {
  const user = getUserFromCookies();

  if (!user) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <p className="text-slate-200">Faça login para ver as vagas recomendadas.</p>
      </main>
    );
  }

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });

  if (!dbUser || dbUser.role !== "WORKER") {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <p className="text-slate-200">Apenas profissionais podem acessar esta área.</p>
      </main>
    );
  }

  const jobs = await prisma.job.findMany({
    where: { status: "OPEN" },
    orderBy: { createdAt: "desc" }
  });

  async function AcceptButton({ jobId }) {
    async function accept() {
      "use server";
    }
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-4xl space-y-6">
        <div className="bg-slate-900/80 border border-amber-300/60 rounded-2xl p-6 shadow-lg">
          <h1 className="text-2xl font-bold text-amber-200 mb-1">Vagas abertas recomendadas</h1>
          <p className="text-sm text-slate-200/90">
            A IA da TrampoCerto está analisando seu perfil para sugerir as melhores oportunidades de renda.
          </p>
        </div>

        {jobs.length === 0 && (
          <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 text-sm text-slate-200/90">
            Nenhuma vaga disponível no momento.
          </div>
        )}

        <div className="space-y-4">
          {jobs.map(job => (
            <div
              key={job.id}
              className="bg-slate-900/80 border border-slate-700 rounded-2xl p-5 flex flex-col gap-2 shadow-md"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-50">{job.title}</h2>
                  <p className="text-sm text-slate-300 whitespace-pre-line">
                    {job.description}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {job.category} • R$ {job.budgetMin.toFixed(2)} - R$ {job.budgetMax.toFixed(2)}
                  </p>
                  {(job.city || job.state) && (
                    <p className="text-xs text-slate-500 mt-1">
                      {job.city} {job.state && `• ${job.state}`}
                    </p>
                  )}
                </div>
              </div>
              <form
                action={async () => {
                  "use server";
                  await prisma.job.update({
                    where: { id: job.id },
                    data: {
                      workerId: dbUser.id,
                      status: "IN_PROGRESS"
                    }
                  });
                }}
              >
                <button
                  type="submit"
                  className="mt-3 inline-flex items-center justify-center px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 text-sm font-semibold shadow-md"
                >
                  Aceitar com IA
                </button>
              </form>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
