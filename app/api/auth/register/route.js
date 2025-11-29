import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password, role, whatsapp } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Dados incompletos" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "E-mail já cadastrado" }, { status: 400 });
    }

    const hash = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name,
        email,
        password: hash,
        role: role || "WORKER",
        whatsapp
      }
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Erro register:", e);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
