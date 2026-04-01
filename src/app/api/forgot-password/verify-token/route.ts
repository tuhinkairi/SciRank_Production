import { prisma } from "@/utils/prismaDB";
import { apiResponse, serializeUser } from "@/utils/apiResponse";

export const POST = async (request: Request) => {
  const body = await request.json();
  const { token } = body;

  if (!token) {
    return apiResponse({
      data: null,
      message: "Token is required",
      status: 400,
    });
  }

  const user = await prisma.user.findFirst({
    where: {
      passwordResetToken: token,
      passwordResetTokenExp: {
        gte: new Date(),
      },
    },
  });

  if (!user) {
    return apiResponse({
      data: null,
      message: "Invalid token or token expired",
      status: 400,
    });
  }

  return apiResponse({
    data: serializeUser(user),
    message: "Token verified successfully",
    status: 200,
  });
};
