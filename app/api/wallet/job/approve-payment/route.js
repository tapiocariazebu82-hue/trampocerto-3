export const runtime = "nodejs";

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromCookies } from "@/lib/auth";
import { getOrCreatePlatformWallet } from "@/lib/platformWallet";

export async function POST(req) {
  try {
    const user = getUserFromCookies();
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const { jobId } = body;

    if (!jobId) {
      return NextResponse.json({ error: "Job não informado" }, { status: 400 });
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId }
    });

    if (!job) {
      return NextResponse.json({ error: "Vaga não encontrada" }, { status: 404 });
    }

    if (user.role !== "ADMIN" && user.id !== job.clientId) {
      return NextResponse.json({ error: "Sem permissão para liberar pagamento" }, { status: 403 });
    }

    if (!job.workerId) {
      return NextResponse.json({ error: "Vaga ainda não tem profissional vinculado" }, { status: 400 });
    }

    const platformWallet = await getOrCreatePlatformWallet();

    const holdTx = await prisma.transaction.findFirst({
      where: {
        jobId: job.id,
        walletId: platformWallet.id,
        type: "HOLD"
      },
      orderBy: { createdAt: "desc" }
    });

    if (!holdTx) {
      return NextResponse.json({ error: "Nenhum pagamento em HOLD encontrado para esse serviço" }, { status: 400 });
    }

    let workerWallet = await prisma.wallet.findUnique({
      where: { userId: job.workerId }
    });

    if (!workerWallet) {
      workerWallet = await prisma.wallet.create({
        data: { userId: job.workerId, balance: 0 }
      });
    }

    const feePercent = Number(process.env.PLATFORM_FEE_PERCENT || 10);
    const feeValue = (holdTx.amount * feePercent) / 100;
    const netAmount = holdTx.amount - feeValue;

    await prisma.$transaction([
      prisma.transaction.create({
        data: {
          walletId: platformWallet.id,
          jobId: job.id,
          amount: netAmount,
          type: "DEBIT"
        }
      }),
      prisma.transaction.create({
        data: {
          walletId: workerWallet.id,
          jobId: job.id,
          amount: netAmount,
          type: "CREDIT"
        }
      }),
      prisma.job.update({
        where: { id: job.id },
        data: { status: "COMPLETED" }
      })
    ]);

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Erro ao liberar pagamento:", e);
    return NextResponse.json({ error: "Erro interno ao liberar pagamento" }, { status: 500 });
  }
}
