import { ArticleReviewStatus } from "@prisma/client";
import type { NextRequest } from "next/server";
import {
  articleInclude,
  cleanOptionalString,
  getRequestActor,
  isAdminActor,
  isAllowedDocumentType,
  isArticleReviewStatus,
  json,
  normalizeTags,
  readJsonBody,
} from "@/utils/cmsApi";
import { prisma } from "@/utils/prismaDB";

export async function GET(request: NextRequest) {
  const actor = await getRequestActor(request);
  const status = request.nextUrl.searchParams.get("status");
  const journalId = request.nextUrl.searchParams.get("journalId");
  const creatorId = request.nextUrl.searchParams.get("creatorId");
  const tag = request.nextUrl.searchParams.get("tag");

  const where: any = {};

  if (journalId) {
    where.journalId = journalId;
  }

  if (creatorId) {
    where.creatorId = creatorId;
  }

  if (tag) {
    where.tags = {
      has: tag,
    };
  }

  if (status) {
    if (!isArticleReviewStatus(status)) {
      return json({ error: "Invalid article status" }, 400);
    }

    where.reviewStatus = status;
  } else if (!actor) {
    where.reviewStatus = ArticleReviewStatus.PUBLISHED;
  } else if (isAdminActor(actor)) {
    // Admin can access every article.
  } else {
    where.OR = [
      {
        reviewStatus: ArticleReviewStatus.PUBLISHED,
      },
      {
        creatorId: actor.user.id,
      },
    ];
  }

  const articles = await prisma.article.findMany({
    where,
    include: articleInclude,
    orderBy: {
      createdAt: "desc",
    },
  });

  return json(articles);
}

export async function POST(request: NextRequest) {
  const actor = await getRequestActor(request);

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  const body = await readJsonBody(request);

  if (!body) {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";

  if (!title) {
    return json({ error: "title is required" }, 400);
  }

  const creatorId =
    actor.type === "ADMIN" && typeof body.creatorId === "string"
      ? body.creatorId
      : actor.type === "USER"
        ? actor.user.id
        : undefined;

  if (!creatorId) {
    return json({ error: "creatorId is required for admin-created articles" }, 400);
  }

  const creator = await prisma.user.findUnique({
    where: {
      id: creatorId,
    },
    select: {
      id: true,
    },
  });

  if (!creator) {
    return json({ error: "Creator not found" }, 404);
  }

  if (body.journalId) {
    const journal = await prisma.journal.findUnique({
      where: {
        id: body.journalId,
      },
      select: {
        id: true,
      },
    });

    if (!journal) {
      return json({ error: "Journal not found" }, 404);
    }
  }

  const documentType = cleanOptionalString(body.documentType);

  if (documentType && !isAllowedDocumentType(documentType)) {
    return json({ error: "documentType must be pdf or docx" }, 400);
  }

  const reviewStatus =
    actor.type === "ADMIN" && isArticleReviewStatus(body.reviewStatus)
      ? body.reviewStatus
      : ArticleReviewStatus.PENDING;

  const article = await prisma.article.create({
    data: {
      title,
      content: cleanOptionalString(body.content) ?? null,
      creatorId,
      journalId: typeof body.journalId === "string" ? body.journalId : null,
      tags: normalizeTags(body.tags),
      documentUrl: cleanOptionalString(body.documentUrl) ?? null,
      documentName: cleanOptionalString(body.documentName) ?? null,
      documentType: documentType ?? null,
      reviewStatus,
      reviewedById:
        actor.type === "ADMIN" && reviewStatus !== ArticleReviewStatus.PENDING
          ? actor.admin.id
          : null,
      reviewedAt:
        actor.type === "ADMIN" && reviewStatus !== ArticleReviewStatus.PENDING
          ? new Date()
          : null,
    },
    include: articleInclude,
  });

  return json(article, 201);
}
