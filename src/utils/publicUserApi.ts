import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PublicUserRole } from "@prisma/client";
import {
  canManageOwnUserRecord,
  getRequestActor,
  isPublicUserRole,
  json,
  publicUserSelect,
  readJsonBody,
} from "@/utils/cmsApi";
import { prisma } from "@/utils/prismaDB";
import { createAuthToken } from "./authToken";

function normalizeEmail(email: unknown) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

export async function listPublicUsers(
  request: NextRequest,
  role: PublicUserRole,
) {
  const actor = await getRequestActor(request);

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  const users = await prisma.user.findMany({
    where: {
      role,
    },
    select: publicUserSelect,
    orderBy: {
      createdAt: "desc",
    },
  });

  return json(users);
}

export async function createPublicUser(request: Request, role: PublicUserRole) {
  const body = await readJsonBody(request);

  if (!body) {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = normalizeEmail(body.email);
  const password = typeof body.password === "string" ? body.password : "";

  if (!name || !email || !password) {
    return json({ error: "name, email and password are required" }, 400);
  }

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    return json({ error: "User already exists" }, 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role,
    },
    select: publicUserSelect,
  });
  const token = await createAuthToken(user)

  return json({ data: { user, token }, message: "user created succesfully", status: 201 }, 201);
}

export async function getPublicUserById(
  request: NextRequest,
  id: string,
  role: PublicUserRole,
) {
  const actor = await getRequestActor(request);

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  const user = await prisma.user.findFirst({
    where: {
      id,
      role,
    },
    select: publicUserSelect,
  });

  if (!user) {
    return json({ error: `${role.toLowerCase()} not found` }, 404);
  }

  if (!canManageOwnUserRecord(actor, id)) {
    return json({ error: "Forbidden" }, 403);
  }

  const token = await createAuthToken(user)

  return json({ data: { user, token }, message: "user created succesfully", status: 200 }, 200);
}

export async function updatePublicUserById(
  request: NextRequest,
  id: string,
  role: PublicUserRole,
) {
  const actor = await getRequestActor(request);

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  if (!canManageOwnUserRecord(actor, id)) {
    return json({ error: "Forbidden" }, 403);
  }

  const existingUser = await prisma.user.findFirst({
    where: {
      id,
      role,
    },
  });

  if (!existingUser) {
    return json({ error: `${role.toLowerCase()} not found` }, 404);
  }

  const body = await readJsonBody(request);

  if (!body) {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const data: {
    name?: string;
    email?: string;
    image?: string | null;
    password?: string;
    role?: PublicUserRole;
  } = {};

  if (typeof body.name === "string" && body.name.trim()) {
    data.name = body.name.trim();
  }

  if (body.image === null) {
    data.image = null;
  } else if (typeof body.image === "string") {
    data.image = body.image.trim();
  }

  if (body.email !== undefined) {
    const email = normalizeEmail(body.email);

    if (!email) {
      return json({ error: "email must be a valid non-empty string" }, 400);
    }

    if (email !== existingUser.email) {
      const emailTaken = await prisma.user.findUnique({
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

  if (actor.type === "ADMIN" && body.role !== undefined) {
    if (!isPublicUserRole(body.role)) {
      return json({ error: "Invalid role" }, 400);
    }

    data.role = body.role;
  }

  const user = await prisma.user.update({
    where: {
      id,
    },
    data,
    select: publicUserSelect,
  });


  const token = await createAuthToken(user)

  return json({ data: { user, token }, message: "user updated succesfully", status: 200 }, 200)
}

export async function deletePublicUserById(
  request: NextRequest,
  id: string,
  role: PublicUserRole,
) {
  const actor = await getRequestActor(request);

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  if (!canManageOwnUserRecord(actor, id)) {
    return json({ error: "Forbidden" }, 403);
  }

  const existingUser = await prisma.user.findFirst({
    where: {
      id,
      role,
    },
    select: {
      id: true,
    },
  });

  if (!existingUser) {
    return json({ error: `${role.toLowerCase()} not found` }, 404);
  }

  await prisma.user.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({ data: null, status: 204, message: `${role.toLowerCase()} deleted successfully` }, { status: 204 });
}
