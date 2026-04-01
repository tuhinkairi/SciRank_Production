import { PublicUserRole } from "@prisma/client";
import type { NextRequest } from "next/server";
import {
  deletePublicUserById,
  getPublicUserById,
  updatePublicUserById,
} from "@/utils/publicUserApi";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return getPublicUserById(request, id, PublicUserRole.PUBLISHER);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return updatePublicUserById(request, id, PublicUserRole.PUBLISHER);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return deletePublicUserById(request, id, PublicUserRole.PUBLISHER);
}
