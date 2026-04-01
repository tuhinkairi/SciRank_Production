import bcrypt from "bcrypt";
import { apiResponse, serializeUser } from "@/utils/apiResponse";
import { createAuthToken } from "@/utils/authToken";
import { prisma } from "@/utils/prismaDB";

export async function POST(request: Request) {
  const body = await request.json();
  const email =
    typeof body.email === "string" ? body.email.toLowerCase().trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return apiResponse({
      data: null,
      message: "Email and password are required",
      status: 400,
    });
  }

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user || !user.password) {
    return apiResponse({
      data: null,
      message: "Invalid email or password",
      status: 401,
    });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return apiResponse({
      data: null,
      message: "Invalid email or password",
      status: 401,
    });
  }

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
    message: "Login successful",
    status: 200,
  });
}
