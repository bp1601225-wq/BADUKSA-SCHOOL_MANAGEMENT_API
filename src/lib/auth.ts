
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { customSession } from "better-auth/plugins";
import { prisma } from "./prisma";
import argon2 from "argon2";

export const auth = betterAuth({
  basePath: process.env.BETTER_AUTH_BASE_PATH,

  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  emailAndPassword: {
    enabled: true,
    disableSignUp: true,

    password: {
      hash: async (password) => {
        return await argon2.hash(password);
      },

      verify: async ({ hash, password }) => {
        return await argon2.verify(hash, password);
      },
    },
  },

  session: {
    expiresIn: 60 * 60 * 24,
  },

  plugins: [
    customSession(async ({ user, session }) => {
      const dbUser = await prisma.user.findUnique({
        where: {
          id: user.id,
        },
        select: {
          name: true,
          schoolId: true,
          school: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
          isActive: true,
        },
      });

      return {
        user: {
          ...user,
          ...dbUser,
        },
        session,
      };
    }),
  ],


  trustedOrigins: [
    "http://localhost:3000",
    "http://localhost:5173",
  ],
});
