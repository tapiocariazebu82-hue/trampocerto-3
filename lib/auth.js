import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const COOKIE_NAME = "trampocerto_token";

export function createToken(payload) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET não definido");
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}

export function verifyToken(token) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET não definido");
  try {
    return jwt.verify(token, secret);
  } catch {
    return null;
  }
}

export function getUserFromCookies() {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}
