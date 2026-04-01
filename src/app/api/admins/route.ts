import bcrypt from "bcrypt";
import type { NextRequest } from "next/server";
import { adminSelect, getRequestActor, json, readJsonBody } from "@/utils/cmsApi";
import { prisma } from "@/utils/prismaDB";

export async function GET(request: NextRequest) {
  const actor = await getRequestActor(request);

  if (!actor || actor.type !== "ADMIN") {
    return json({ error: "Unauthorized" }, 401);
  }

  const admins = await prisma.admin.findMany({
    select: adminSelect,
    orderBy: {
      createdAt: "desc",
    },
  });

  return json(admins);
}

export async function POST(request: NextRequest) {
  const actor = await getRequestActor(request);
  const adminCount = await prisma.admin.count();

  if (adminCount > 0 && (!actor || actor.type !== "ADMIN")) {
    return json({ error: "Unauthorized" }, 401);
  }

  const body = await readJsonBody(request);

  if (!body) {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!name || !email || !password) {
    return json({ error: "name, email and password are required" }, 400);
  }

  const existingAdmin = await prisma.admin.findUnique({
    where: {
      email,
    },
  });

  if (existingAdmin) {
    return json({ error: "Admin already exists" }, 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.admin.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
    select: adminSelect,
  });

  return json(admin, 201);
}
