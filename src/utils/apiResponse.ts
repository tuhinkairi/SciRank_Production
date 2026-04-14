import { NextResponse } from "next/server";

export function apiResponse<T>({
  data = null,
  message,
  status,
}: {
  data?: T | null;
  message: string;
  status: number;
}) {
  return NextResponse.json(
    {
      data,
      message,
      status,
    },
    { status },
  );
}

export function serializeUser(user: {
  id: string;
  name: string | null;
  email: string | null;
  role: string;
  image?: string | null;
  emailVerified?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    image: user.image ?? null,
    emailVerified: user.emailVerified ?? null,
    createdAt: user.createdAt ?? null,
    updatedAt: user.updatedAt ?? null,
  };
}
