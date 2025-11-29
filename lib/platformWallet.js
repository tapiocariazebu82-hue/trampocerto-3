import prisma from "@/lib/prisma";

export async function getOrCreatePlatformWallet() {
  let user = await prisma.user.findFirst({
    where: { email: "system@trampocerto.local" }
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        name: "TrampoCerto Sistema",
        email: "system@trampocerto.local",
        password: "system",
        role: "ADMIN"
      }
    });
  }

  let wallet = await prisma.wallet.findUnique({
    where: { userId: user.id }
  });

  if (!wallet) {
    wallet = await prisma.wallet.create({
      data: {
        userId: user.id,
        balance: 0
      }
    });
  }

  return wallet;
}
