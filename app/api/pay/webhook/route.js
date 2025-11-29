export const runtime = "nodejs";

import { NextResponse } from "next/server";
import mercadopago from "mercadopago";
import prisma from "@/lib/prisma";
import { getOrCreatePlatformWallet } from "@/lib/platformWallet";

mercadopago.configure({
  access_token: process.env.MP_ACCESS_TOKEN
});

export async function POST(req) {
  try {
    const body = await req.json();

    const paymentId = body?.data?.id;
    if (!paymentId) {
      return NextResponse.json({ ok: true });
    }

    const payment = await mercadopago.payment.findById(paymentId);
    const p = payment.body;

    if (p.status !== "approved") {
      return NextResponse.json({ ok: true });
    }

    const jobId = p.metadata?.jobId;
    const amount = Number(p.transaction_amount || 0);

    if (!jobId || !amount) {
      return NextResponse.json({ ok: true });
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId }
    });

    if (!job) {
      return NextResponse.json({ ok: true });
    }

    const platformWallet = await getOrCreatePlatformWallet();

    await prisma.transaction.create({
      data: {
        walletId: platformWallet.id,
        jobId: job.id,
        amount,
        type: "HOLD"
      }
    });

    await prisma.job.update({
      where: { id: job.id },
      data: { status: "IN_PROGRESS" }
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Erro no webhook MP:", e);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ ok: true });
}
