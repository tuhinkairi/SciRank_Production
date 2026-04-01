import bcrypt from "bcrypt";
import { PublicUserRole } from "@prisma/client";
import { apiResponse, serializeUser } from "@/utils/apiResponse";
import { createAuthToken } from "@/utils/authToken";
import { prisma } from "@/utils/prismaDB";

export async function POST(request: any) {
  const body = await request.json();
  const { name, email, password, role } = body;

  if (!name || !email || !password) {
    return apiResponse({
      data: null,
      message: "Name, email and password are required",
      status: 400,
    });
  }

  const userRole =
    role === PublicUserRole.PUBLISHER
      ? PublicUserRole.PUBLISHER
      : PublicUserRole.AUTHOR;

  const exist = await prisma.user.findUnique({
    where: {
      email: email.toLowerCase(),
    },
  });

  if (exist) {
    return apiResponse({
      data: null,
      message: "User already exists",
      status: 409,
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: userRole,
    },
  });

  const token = await createAuthToken({
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  });

  return apiResponse({
    data: {
      token,
      user: serializeUser(user),
    },
    message: "User created successfully",
    status: 201,
  });
}
