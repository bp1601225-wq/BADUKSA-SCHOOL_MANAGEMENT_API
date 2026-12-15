
import { fromNodeHeaders } from "better-auth/node";
import { Request, Response, NextFunction } from "express";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";

export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    console.log("Logged-in user:", session?.user);

    if (!session) {
      return res.status(401).json({
        message: "Authentication required. Please log in.",
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        id: session.user.id,
      },select:{
        name:true,
        school:true,
        isActive:true
      }
    });

    if (!user || !user.isActive) {
      return res.status(403).json({
        message: "User account is inactive or does not exist.",
      });
    }

    (req as any).user = user;

    next();

  } catch (error) {
    next(error);
  }
};
