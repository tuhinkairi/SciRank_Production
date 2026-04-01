import bcrypt from "bcrypt";
import { prisma } from "@/utils/prismaDB";
import { apiResponse } from "@/utils/apiResponse";

export async function POST(request: Request) {
	const body = await request.json();
	const { email, password } = body;

	if (!email || !password) {
		return apiResponse({
			data: null,
			message: "Email and password are required",
			status: 400,
		});
	}

	const formatedEmail = email.toLowerCase();

	const user = await prisma.user.findUnique({
		where: {
			email: formatedEmail,
		},
	});

	if (!user) {
		return apiResponse({
			data: null,
			message: "Email does not exist",
			status: 404,
		});
	}

	const hashedPassword = await bcrypt.hash(password, 10);

	try {
		await prisma.user.update({
			where: {
				email: formatedEmail,
			},
			data: {
				password: hashedPassword,
				passwordResetToken: null,
				passwordResetTokenExp: null,
			},
		});

		return apiResponse({
			data: null,
			message: "Password updated successfully",
			status: 200,
		});
	} catch (error) {
		return apiResponse({
			data: null,
			message: "Internal error",
			status: 500,
		});
	}
}
