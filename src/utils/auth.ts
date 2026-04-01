import bcrypt from "bcrypt";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { PublicUserRole } from "@prisma/client";
import { prisma } from "./prismaDB";
import type { Adapter } from "next-auth/adapters";
import { createAuthToken } from "./authToken";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/auth/signin",
  },
  adapter: PrismaAdapter(prisma) as Adapter,
  secret: process.env.SECRET,
  session: {
    strategy: "jwt",
  },

  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "Jhondoe" },
        password: { label: "Password", type: "password" },
        username: { label: "Username", type: "text", placeholder: "Jhon Doe" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Please enter an email or password");
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email.toLowerCase(),
          },
        });

        if (!user || !user?.password) {
          throw new Error("Invalid email or password");
        }

        const passwordMatch = await bcrypt.compare(
          credentials.password,
          user.password,
        );

        if (!passwordMatch) {
          throw new Error("Incorrect password");
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
        };
      },
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    EmailProvider({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: Number(process.env.EMAIL_SERVER_PORT),
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },
      from: process.env.EMAIL_FROM,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        const normalizedEmail = user.email.toLowerCase();
        const existingUser = await prisma.user.findFirst({
          where: {
            OR: [
              {
                id: user.id,
              },
              {
                email: normalizedEmail,
              },
            ],
          },
        });

        if (existingUser) {
          await prisma.user.update({
            where: {
              id: existingUser.id,
            },
            data: {
              email: normalizedEmail,
              name: user.name ?? existingUser.name,
              image: user.image ?? existingUser.image,
              role: existingUser.role ?? PublicUserRole.AUTHOR,
            },
          });

          user.id = existingUser.id;
          user.role = existingUser.role;
        }
      }

      return true;
    },

    jwt: async ({ token, user }) => {
      const role =
        user?.role ??
        token.role ??
        (user?.email
          ? (
              await prisma.user.findFirst({
                where: {
                  email: user.email.toLowerCase(),
                },
                select: {
                  role: true,
                },
              })
            )?.role
          : undefined) ??
        PublicUserRole.AUTHOR;

      if (user) {
        return {
          ...token,
          id: user.id,
          role,
          accessToken: await createAuthToken({
            id: user.id,
            email: user.email ?? null,
            role,
            name: user.name,
          }),
        };
      }

      return token;
    },

    session: async ({ session, token }) => {
      if (session?.user) {
        return {
          ...session,
          user: {
            ...session.user,
            id: token?.id as string,
            role: token?.role,
          },
          accessToken: token?.accessToken as string | undefined,
        };
      }
      return session;
    },

    async redirect({ url, baseUrl }) {
      return `${baseUrl}/dashboard`;
    },
  },

  // debug: process.env.NODE_ENV === "developement",
};
