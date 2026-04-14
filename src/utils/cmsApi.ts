import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  ArticleReviewStatus,
  JournalReviewStatus,
  PublicUserRole,
} from "@prisma/client";
import { authOptions } from "@/utils/auth";
import { prisma } from "@/utils/prismaDB";

type SessionUser = {
  id?: string;
  email?: string | null;
};

export type RequestActor =
  | {
      type: "ADMIN";
      admin: {
        id: string;
        email: string;
        name: string | null;
      };
    }
  | {
      type: "USER";
      user: {
        id: string;
        email: string | null;
        name: string | null;
        role: PublicUserRole;
      };
    };

export const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  image: true,
  emailVerified: true,
  createdAt: true,
  updatedAt: true,
} as const;

export const adminSelect = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} as const;

export const journalInclude = {
  publisher: {
    select: publicUserSelect,
  },
  reviewedBy: {
    select: adminSelect,
  },
  articles: {
    include: {
      creator: {
        select: publicUserSelect,
      },
      reviewedBy: {
        select: adminSelect,
      },
    },
  },
} as const;

export const articleInclude = {
  creator: {
    select: publicUserSelect,
  },
  journal: {
    include: {
      publisher: {
        select: publicUserSelect,
      },
      reviewedBy: {
        select: adminSelect,
      },
    },
  },
  reviewedBy: {
    select: adminSelect,
  },
} as const;

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export async function readJsonBody(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function isPublicUserRole(value: unknown): value is PublicUserRole {
  return Object.values(PublicUserRole).includes(value as PublicUserRole);
}

export function isJournalReviewStatus(
  value: unknown,
): value is JournalReviewStatus {
  return Object.values(JournalReviewStatus).includes(
    value as JournalReviewStatus,
  );
}

export function isArticleReviewStatus(
  value: unknown,
): value is ArticleReviewStatus {
  return Object.values(ArticleReviewStatus).includes(
    value as ArticleReviewStatus,
  );
}

export function cleanOptionalString(value: unknown) {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function normalizeTags(value: unknown) {
  if (value === undefined || value === null) {
    return [];
  }

  const rawTags = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];

  return Array.from(
    new Set(
      rawTags
        .filter((tag): tag is string => typeof tag === "string")
        .map((tag) => tag.trim())
        .filter(Boolean),
    ),
  );
}

export function isAllowedDocumentType(value: string) {
  return [
    "pdf",
    "docx",
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ].includes(value);
}

export async function getRequestActor(request: NextRequest) {
  const adminId = request.headers.get("x-admin-id");

  if (adminId) {
    const admin = await prisma.admin.findUnique({
      where: {
        id: adminId,
      },
      select: adminSelect,
    });

    if (admin) {
      return {
        type: "ADMIN",
        admin,
      } satisfies RequestActor;
    }
  }

  const session = await getServerSession(authOptions);
  const sessionUser = session?.user as SessionUser | undefined;

  if (!sessionUser?.id && !sessionUser?.email) {
    return null;
  }

  const user = await prisma.user.findFirst({
    where: sessionUser.id
      ? {
          id: sessionUser.id,
        }
      : {
          email: sessionUser.email ?? undefined,
        },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });

  if (!user) {
    return null;
  }

  return {
    type: "USER",
    user,
  } satisfies RequestActor;
}

export function isAdminActor(
  actor: RequestActor | null,
): actor is Extract<RequestActor, { type: "ADMIN" }> {
  return actor?.type === "ADMIN";
}

export function isPublisherActor(actor: RequestActor | null) {
  return actor?.type === "USER" && actor.user.role === PublicUserRole.PUBLISHER;
}

export function canManageOwnUserRecord(
  actor: RequestActor | null,
  userId: string,
) {
  if (!actor) {
    return false;
  }

  if (actor.type === "ADMIN") {
    return true;
  }

  return actor.user.id === userId;
}
