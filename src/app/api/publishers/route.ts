import { PublicUserRole } from "@prisma/client";
import type { NextRequest } from "next/server";
import { createPublicUser, listPublicUsers } from "@/utils/publicUserApi";

export async function GET(request: NextRequest) {
  return listPublicUsers(request, PublicUserRole.PUBLISHER);
}

export async function POST(request: Request) {
  return createPublicUser(request, PublicUserRole.PUBLISHER);
}
