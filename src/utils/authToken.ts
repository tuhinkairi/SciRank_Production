import { encode } from "next-auth/jwt";

type AuthTokenUser = {
  id: string;
  email: string | null;
  role: string;
  name?: string | null;
};

export async function createAuthToken(user: AuthTokenUser) {
  const secret = process.env.NEXTAUTH_SECRET ?? process.env.SECRET;

  if (!secret) {
    throw new Error("Auth secret is not configured");
  }

  return encode({
    secret,
    maxAge: 30 * 24 * 60 * 60,
    token: {
      sub: user.id,
      email: user.email,
      role: user.role,
      name: user.name ?? null,
    },
  });
}
