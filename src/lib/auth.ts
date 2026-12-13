import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import argon2 from "argon2";

export const auth = betterAuth({

  basePath: process.env.BETTER_AUTH_BASE_PATH,

    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),

    emailAndPassword: {
        enabled: true,
        disableSignUp:true,
        // requireEmailVerification:true,

             
password: {
	hash: async (password) => {
		return await argon2.hash(password)
	},


	verify: async ({ hash, password }) => {
		return await argon2.verify(hash, password)
	}

},




    user:{
        additionalFields:{
        }
    },


    session:{
        expiresIn: 60 * 60 * 60 * 24
    },

        rateLimit:{
        enabled:true,
            window:1200,
            max:5
        }
    

    },


      trustedOrigins: [
    "http://localhost:3000",
    "http://localhost:5173",

  ],
});