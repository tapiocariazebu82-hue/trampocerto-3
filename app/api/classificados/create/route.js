import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromCookies } from "@/lib/auth";

export async function POST(req) {
  try {
    const user = getUserFromCookies();
    if (!user) {
      return NextResponse.json({ error: "Faça login para anunciar" }, { status: 401 });
    }

    const body = await req.json();
    const { title, description, price, category, type, city, state } = body;

    if (!title || !description || !price) {
      return NextResponse.json({ error: "Preencha título, descrição e preço" }, { status: 400 });
    }

    await prisma.listing.create({
      data: {
        title,
        description,
        price,
        category: category || "Outros",
        type: type || "OUTROS",
        city,
        state,
        ownerId: user.id
      }
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Erro create listing:", e);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
