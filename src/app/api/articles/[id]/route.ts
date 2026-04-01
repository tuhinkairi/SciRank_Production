import { ArticleReviewStatus } from "@prisma/client";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  articleInclude,
  cleanOptionalString,
  getRequestActor,
  isAllowedDocumentType,
  isArticleReviewStatus,
  json,
  normalizeTags,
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

  const article = await prisma.article.findUnique({
    where: {
      id,
    },
    include: articleInclude,
  });

  if (!article) {
    return json({ error: "Article not found" }, 404);
  }

  const canAccess =
    article.reviewStatus === ArticleReviewStatus.PUBLISHED ||
    actor?.type === "ADMIN" ||
    (actor?.type === "USER" && actor.user.id === article.creatorId);

  if (!canAccess) {
    return json({ error: "Forbidden" }, 403);
  }

  return json(article);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const actor = await getRequestActor(request);
  const { id } = await context.params;

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  const article = await prisma.article.findUnique({
    where: {
      id,
    },
  });

  if (!article) {
    return json({ error: "Article not found" }, 404);
  }

  const canManage =
    actor.type === "ADMIN" ||
    (actor.type === "USER" && actor.user.id === article.creatorId);

  if (!canManage) {
    return json({ error: "Forbidden" }, 403);
  }

  const body = await readJsonBody(request);

  if (!body) {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const data: {
    title?: string;
    content?: string | null;
    journalId?: string | null;
    creatorId?: string;
    tags?: string[];
    documentUrl?: string | null;
    documentName?: string | null;
    documentType?: string | null;
    reviewStatus?: ArticleReviewStatus;
    reviewedById?: string | null;
    reviewedAt?: Date | null;
  } = {};

  if (typeof body.title === "string" && body.title.trim()) {
    data.title = body.title.trim();
  }

  if (body.content !== undefined) {
    data.content = cleanOptionalString(body.content) ?? null;
  }

  if (body.tags !== undefined) {
    data.tags = normalizeTags(body.tags);
  }

  if (body.documentUrl !== undefined) {
    data.documentUrl = cleanOptionalString(body.documentUrl) ?? null;
  }

  if (body.documentName !== undefined) {
    data.documentName = cleanOptionalString(body.documentName) ?? null;
  }

  if (body.documentType !== undefined) {
    const documentType = cleanOptionalString(body.documentType);

    if (documentType && !isAllowedDocumentType(documentType)) {
      return json({ error: "documentType must be pdf or docx" }, 400);
    }

    data.documentType = documentType ?? null;
  }

  if (body.journalId !== undefined) {
    if (body.journalId !== null && typeof body.journalId !== "string") {
      return json({ error: "journalId must be a string or null" }, 400);
    }

    if (typeof body.journalId === "string") {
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

    data.journalId = body.journalId;
  }

  if (actor.type === "ADMIN") {
    if (typeof body.creatorId === "string" && body.creatorId) {
      data.creatorId = body.creatorId;
    }

    if (body.reviewStatus !== undefined) {
      if (!isArticleReviewStatus(body.reviewStatus)) {
        return json({ error: "Invalid article status" }, 400);
      }

      data.reviewStatus = body.reviewStatus;
      data.reviewedById =
        body.reviewStatus === ArticleReviewStatus.PENDING ? null : actor.admin.id;
      data.reviewedAt =
        body.reviewStatus === ArticleReviewStatus.PENDING ? null : new Date();
    }
  } else if (body.reviewStatus !== undefined) {
    return json({ error: "Only admins can change article review status" }, 403);
  } else {
    data.reviewStatus = ArticleReviewStatus.PENDING;
    data.reviewedById = null;
    data.reviewedAt = null;
  }

  const updatedArticle = await prisma.article.update({
    where: {
      id,
    },
    data,
    include: articleInclude,
  });

  return json(updatedArticle);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const actor = await getRequestActor(request);
  const { id } = await context.params;

  if (!actor) {
    return json({ error: "Unauthorized" }, 401);
  }

  const article = await prisma.article.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
      creatorId: true,
    },
  });

  if (!article) {
    return json({ error: "Article not found" }, 404);
  }

  const canManage =
    actor.type === "ADMIN" ||
    (actor.type === "USER" && actor.user.id === article.creatorId);

  if (!canManage) {
    return json({ error: "Forbidden" }, 403);
  }

  await prisma.article.delete({
    where: {
      id,
    },
  });

  return NextResponse.json(null, { status: 204 });
}
