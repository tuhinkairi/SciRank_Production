import { JournalReviewStatus, PublicUserRole } from "@prisma/client";
import type { NextRequest } from "next/server";
import {
  cleanOptionalString,
  getRequestActor,
  isAdminActor,
  isJournalReviewStatus,
  isPublisherActor,
  journalInclude,
  json,
  readJsonBody,
} from "@/utils/cmsApi";
import { prisma } from "@/utils/prismaDB";

export async function GET(request: NextRequest) {
  const actor = await getRequestActor(request);
  const status = request.nextUrl.searchParams.get("status");
  const publisherId = request.nextUrl.searchParams.get("publisherId");

  const where: any = {};

  if (publisherId) {
    where.publisherId = publisherId;
  }

  if (status) {
    if (!isJournalReviewStatus(status)) {
      return json({ error: "Invalid journal status" }, 400);
    }

    where.reviewStatus = status;
  } else if (!actor) {
    where.reviewStatus = JournalReviewStatus.VERIFIED;
  } else if (isAdminActor(actor)) {
    // Admin can access every journal.
  } else {
    where.OR = [
      {
        reviewStatus: JournalReviewStatus.VERIFIED,
      },
      {
        publisherId: actor.user.id,
      },
    ];
  }

  const journals = await prisma.journal.findMany({
    where,
    include: journalInclude,
    orderBy: {
      createdAt: "desc",
    },
  });

  return json(journals);
}

export async function POST(request: NextRequest) {
  const actor = await getRequestActor(request);

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  if (!isAdminActor(actor) && !isPublisherActor(actor)) {
    return json({ error: "Only publishers or admins can create journals" }, 403);
  }

  const body = await readJsonBody(request);

  if (!body) {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";

  if (!title) {
    return json({ error: "title is required" }, 400);
  }

  const requestedPublisherId =
    typeof body.publisherId === "string" ? body.publisherId : undefined;
  const publisherId =
    actor.type === "ADMIN" ? requestedPublisherId ?? undefined : actor.user.id;

  if (!publisherId) {
    return json({ error: "publisherId is required for admin-created journals" }, 400);
  }

  const publisher = await prisma.user.findFirst({
    where: {
      id: publisherId,
      role: PublicUserRole.PUBLISHER,
    },
    select: {
      id: true,
    },
  });

  if (!publisher) {
    return json({ error: "Publisher not found" }, 404);
  }

  const reviewStatus =
    actor.type === "ADMIN" && isJournalReviewStatus(body.reviewStatus)
      ? body.reviewStatus
      : JournalReviewStatus.PENDING;

  const journal = await prisma.journal.create({
    data: {
      title,
      description: cleanOptionalString(body.description) ?? null,
      publisherId,
      reviewStatus,
      reviewedById:
        actor.type === "ADMIN" && reviewStatus !== JournalReviewStatus.PENDING
          ? actor.admin.id
          : null,
      reviewedAt:
        actor.type === "ADMIN" && reviewStatus !== JournalReviewStatus.PENDING
          ? new Date()
          : null,
    },
    include: journalInclude,
  });

  return json(journal, 201);
}
