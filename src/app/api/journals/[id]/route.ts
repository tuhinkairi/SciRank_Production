import { JournalReviewStatus } from "@prisma/client";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  cleanOptionalString,
  getRequestActor,
  isJournalReviewStatus,
  journalInclude,
  json,
  readJsonBody,
} from "@/utils/cmsApi";
import { prisma } from "@/utils/prismaDB";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const actor = await getRequestActor(request);
  const { id } = await context.params;

  const journal = await prisma.journal.findUnique({
    where: {
      id,
    },
    include: journalInclude,
  });

  if (!journal) {
    return json({ error: "Journal not found" }, 404);
  }

  const canAccess =
    journal.reviewStatus === JournalReviewStatus.VERIFIED ||
    actor?.type === "ADMIN" ||
    (actor?.type === "USER" && actor.user.id === journal.publisherId);

  if (!canAccess) {
    return json({ error: "Forbidden" }, 403);
  }

  return json(journal);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const actor = await getRequestActor(request);
  const { id } = await context.params;

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  const journal = await prisma.journal.findUnique({
    where: {
      id,
    },
  });

  if (!journal) {
    return json({ error: "Journal not found" }, 404);
  }

  const canManage =
    actor.type === "ADMIN" ||
    (actor.type === "USER" && actor.user.id === journal.publisherId);

  if (!canManage) {
    return json({ error: "Forbidden" }, 403);
  }

  const body = await readJsonBody(request);

  if (!body) {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const data: {
    title?: string;
    description?: string | null;
    publisherId?: string;
    reviewStatus?: JournalReviewStatus;
    reviewedById?: string | null;
    reviewedAt?: Date | null;
  } = {};

  if (typeof body.title === "string" && body.title.trim()) {
    data.title = body.title.trim();
  }

  if (body.description !== undefined) {
    data.description = cleanOptionalString(body.description) ?? null;
  }

  if (actor.type === "ADMIN") {
    if (typeof body.publisherId === "string" && body.publisherId) {
      data.publisherId = body.publisherId;
    }

    if (body.reviewStatus !== undefined) {
      if (!isJournalReviewStatus(body.reviewStatus)) {
        return json({ error: "Invalid journal status" }, 400);
      }

      data.reviewStatus = body.reviewStatus;
      data.reviewedById =
        body.reviewStatus === JournalReviewStatus.PENDING ? null : actor.admin.id;
      data.reviewedAt =
        body.reviewStatus === JournalReviewStatus.PENDING ? null : new Date();
    }
  } else if (body.reviewStatus !== undefined) {
    return json({ error: "Only admins can change journal review status" }, 403);
  } else {
    data.reviewStatus = JournalReviewStatus.PENDING;
    data.reviewedById = null;
    data.reviewedAt = null;
  }

  const updatedJournal = await prisma.journal.update({
    where: {
      id,
    },
    data,
    include: journalInclude,
  });

  return json(updatedJournal);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const actor = await getRequestActor(request);
  const { id } = await context.params;

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  const journal = await prisma.journal.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
      publisherId: true,
    },
  });

  if (!journal) {
    return json({ error: "Journal not found" }, 404);
  }

  const canManage =
    actor.type === "ADMIN" ||
    (actor.type === "USER" && actor.user.id === journal.publisherId);

  if (!canManage) {
    return json({ error: "Forbidden" }, 403);
  }

  await prisma.journal.delete({
    where: {
      id,
    },
  });

  return NextResponse.json(null, { status: 204 });
}
