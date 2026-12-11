import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";

export const requireSchoolAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id;

    if (!userId) {
      return res.status(401).json({
        message: "Authentication required.",
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        role: true,
      },
    });

    if (!user || user.role?.name !== "SCHOOL_ADMIN") {
      return res.status(403).json({
        message: "Acess denied, you are not required to perform this action",
      });
    }

    next();

  } catch (error) {
    next(error);
  }
};