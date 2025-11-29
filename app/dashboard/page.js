import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const cookieStore = cookies();
  const token = cookieStore.get("trampocerto_token")?.value || null;
  const user = token ? verifyToken(token) : null;

  if (!user) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-slate-900/80 border border-red-500/40 rounded-2xl p-8 shadow-glow text-center space-y-4">
          <h1 className="text-2xl font-bold text-red-200">Sessão expirada</h1>
          <p className="text-sm text-slate-300">Faça login novamente para acessar seu painel inteligente.</p>
          <Link href="/auth/login" className="inline-block px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 shadow-glow">
            Ir para o login
          </Link>
        </div>
      </main>
    );
  }

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });

  const isClient = dbUser?.role === "CLIENT";
  const isWorker = dbUser?.role === "WORKER";
  const isAdmin = dbUser?.role === "ADMIN";

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-5xl space-y-8">
        <div className="bg-slate-900/80 border border-violet-500/40 rounded-2xl p-6 shadow-glow">
          <p className="text-sm text-violet-300 font-semibold uppercase tracking-[0.2em] mb-2">
            Painel Inteligente • IA no comando
          </p>
          <h1 className="text-2xl md:text-3xl font-bold">
            Olá, {dbUser?.name}{" "}
            <span className="text-sm font-normal text-slate-400">
              ({dbUser?.role})
            </span>
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl">
            A IA da TrampoCerto está monitorando vagas, anúncios e pagamentos em tempo real para maximizar sua renda
            e proteger todas as operações.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {isClient && (
            <>
              <Link
                href="/dashboard/jobs/new"
                className="block bg-violet-600/80 hover:bg-violet-500 rounded-2xl p-5 shadow-glow border border-violet-400/40"
              >
                <h2 className="text-lg font-semibold mb-1">+ Criar nova vaga com IA</h2>
                <p className="text-sm text-violet-100/90">
                  Descreva o serviço que você precisa e deixe a IA atrair os profissionais ideais, filtrando golpes e
                  otimizando o orçamento.
                </p>
              </Link>
              <Link
                href="/classificados/novo"
                className="block bg-emerald-600/80 hover:bg-emerald-500 rounded-2xl p-5 shadow-lg border border-emerald-300/60"
              >
                <h2 className="text-lg font-semibold mb-1">+ Anunciar veículo / imóvel</h2>
                <p className="text-sm text-emerald-100/90">
                  Crie anúncios tipo OLX com IA ajudando na descrição, preço sugerido e destaque estratégico para
                  atrair compradores.
                </p>
              </Link>
            </>
          )}

          {isWorker && (
            <>
              <Link
                href="/dashboard/jobs"
                className="block bg-amber-500/90 hover:bg-amber-400 rounded-2xl p-5 shadow-lg text-slate-900 border border-amber-200/70"
              >
                <h2 className="text-lg font-semibold mb-1">Vagas abertas recomendadas</h2>
                <p className="text-sm text-slate-900/90">
                  Veja serviços que combinam com o seu perfil e deixe a IA filtrar as melhores oportunidades para você.
                </p>
              </Link>
              <Link
                href="/classificados"
                className="block bg-slate-900/80 hover:bg-slate-800 rounded-2xl p-5 shadow border border-slate-600/70"
              >
                <h2 className="text-lg font-semibold mb-1">Classificados inteligentes</h2>
                <p className="text-sm text-slate-200/90">
                  Explore ofertas de veículos, imóveis e serviços extras alinhados com o seu perfil e região.
                </p>
              </Link>
            </>
          )}

          {isAdmin && (
            <Link
              href="/painel-imperador"
              className="block bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 rounded-2xl p-5 shadow-glow border border-yellow-200/80"
            >
              <h2 className="text-lg font-semibold mb-1 text-slate-900">Painel do Dono (Supremo)</h2>
              <p className="text-sm text-slate-900/90">
                Visualize faturamento, taxas coletadas, volume de transações, categorias mais lucrativas e a saúde
                completa do Império TrampoCerto.
              </p>
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
