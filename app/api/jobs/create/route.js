import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromCookies } from "@/lib/auth";

export async function POST(req) {
  try {
    const user = getUserFromCookies();
    if (!user || user.role !== "CLIENT") {
      return NextResponse.json({ error: "Apenas clientes podem criar vagas" }, { status: 401 });
    }

    const body = await req.json();
    const { title, description, category, budgetMin, budgetMax, city, state } = body;

    if (!title || !description || !budgetMin || !budgetMax) {
      return NextResponse.json({ error: "Preencha todos os campos obrigatórios" }, { status: 400 });
    }

    await prisma.job.create({
      data: {
        title,
        description,
        category: category || "Outros",
        budgetMin,
        budgetMax,
        city,
        state,
        clientId: user.id
      }
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Erro create job:", e);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
