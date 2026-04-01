import { prisma } from "@/utils/prismaDB";
import crypto from "crypto";
import { sendEmail } from "@/utils/email";
import { apiResponse } from "@/utils/apiResponse";

export async function POST(request: Request) {
	const body = await request.json();
	const { email } = body;

	if (!email) {
		return apiResponse({
			data: null,
			message: "Email is required",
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
			message: "User doesn't exist",
			status: 404,
		});
	}

	const resetToken = crypto.randomBytes(20).toString("hex");

	const passwordResetTokenExp = new Date();
	passwordResetTokenExp.setMinutes(passwordResetTokenExp.getMinutes() + 10);

	await prisma.user.update({
		where: {
			email: formatedEmail,
		},
		data: {
			passwordResetToken: resetToken,
			passwordResetTokenExp,
		},
	});

	const resetURL = `${process.env.SITE_URL}/reset-password/${resetToken}`;

	try {
		await sendEmail({
			to: formatedEmail,
			subject: "Reset your password",
			html: ` 
      <div>
        <h1>You requested a password reset</h1>
        <p>Click the link below to reset your password</p>
        <a href="${resetURL}" target="_blank">Reset Password</a>
      </div>
      `,
		});

		return apiResponse({
			data: null,
			message: "An email has been sent to your email",
			status: 200,
		});
	} catch (error) {
		return apiResponse({
			data: null,
			message: "An error has occurred. Please try again!",
			status: 500,
		});
	}
}
