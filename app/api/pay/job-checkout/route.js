export const runtime = "nodejs";

import { NextResponse } from "next/server";
import mercadopago from "mercadopago";
import prisma from "@/lib/prisma";
import { getUserFromCookies } from "@/lib/auth";

mercadopago.configure({
  access_token: process.env.MP_ACCESS_TOKEN
});

export async function POST(req) {
  try {
    const user = getUserFromCookies();
    if (!user || user.role !== "CLIENT") {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const { jobId, amount } = body;

    if (!jobId) {
      return NextResponse.json({ error: "Job não informado" }, { status: 400 });
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId }
    });

    if (!job) {
      return NextResponse.json({ error: "Vaga não encontrada" }, { status: 404 });
    }

    if (job.clientId !== user.id) {
      return NextResponse.json({ error: "Essa vaga não é sua" }, { status: 403 });
    }

    const value = Number(amount || job.budgetMax || job.budgetMin || 0);
    if (!value || value <= 0) {
      return NextResponse.json({ error: "Valor inválido para pagamento" }, { status: 400 });
    }

    const preference = await mercadopago.preferences.create({
      items: [
        {
          title: job.title,
          description: job.description?.slice(0, 180) || "Serviço TrampoCerto",
          quantity: 1,
          unit_price: value,
          currency_id: "BRL"
        }
      ],
      metadata: {
        jobId: job.id,
        clientId: user.id
      },
      external_reference: `job_${job.id}`,
      back_urls: {
        success: `${process.env.APP_URL}/pagamento/sucesso`,
        failure: `${process.env.APP_URL}/pagamento/erro`,
        pending: `${process.env.APP_URL}/pagamento/pendente`
      },
      auto_return: "approved"
    });

    const pref = preference.body;

    return NextResponse.json({
      ok: true,
      init_point: pref.init_point,
      sandbox_init_point: pref.sandbox_init_point,
      preference_id: pref.id
    });
  } catch (e) {
    console.error("Erro no job-checkout:", e);
    return NextResponse.json(
      { error: "Erro ao iniciar pagamento" },
      { status: 500 }
    );
  }
}
