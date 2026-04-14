import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { adminSelect, getRequestActor, json, readJsonBody } from "@/utils/cmsApi";
import { prisma } from "@/utils/prismaDB";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const actor = await getRequestActor(request);
  const { id } = await context.params;

  if (!actor || actor.type !== "ADMIN") {
    return json({ error: "Unauthorized" }, 401);
  }

  const admin = await prisma.admin.findUnique({
    where: {
      id,
    },
    select: adminSelect,
  });

  if (!admin) {
    return json({ error: "Admin not found" }, 404);
  }

  return json(admin);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const actor = await getRequestActor(request);
  const { id } = await context.params;

  if (!actor || actor.type !== "ADMIN") {
    return json({ error: "Unauthorized" }, 401);
  }

  const existingAdmin = await prisma.admin.findUnique({
    where: {
      id,
    },
  });

  if (!existingAdmin) {
    return json({ error: "Admin not found" }, 404);
  }

  const body = await readJsonBody(request);

  if (!body) {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const data: {
    name?: string;
    email?: string;
    password?: string;
  } = {};

  if (typeof body.name === "string" && body.name.trim()) {
    data.name = body.name.trim();
  }

  if (body.email !== undefined) {
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email) {
      return json({ error: "email must be a valid non-empty string" }, 400);
    }

    if (email !== existingAdmin.email) {
      const emailTaken = await prisma.admin.findUnique({
        where: {
          email,
        },
      });

      if (emailTaken) {
        return json({ error: "Email already in use" }, 409);
      }
    }

    data.email = email;
  }

  if (body.password !== undefined) {
    if (typeof body.password !== "string" || !body.password.trim()) {
      return json({ error: "password must be a non-empty string" }, 400);
    }

    data.password = await bcrypt.hash(body.password, 10);
  }

  const admin = await prisma.admin.update({
    where: {
      id,
    },
    data,
    select: adminSelect,
  });

  return json(admin);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const actor = await getRequestActor(request);
  const { id } = await context.params;

  if (!actor || actor.type !== "ADMIN") {
    return json({ error: "Unauthorized" }, 401);
  }

  const existingAdmin = await prisma.admin.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
    },
  });

  if (!existingAdmin) {
    return json({ error: "Admin not found" }, 404);
  }

  await prisma.admin.delete({
    where: {
      id,
    },
  });

  return NextResponse.json(null, { status: 204 });
}
