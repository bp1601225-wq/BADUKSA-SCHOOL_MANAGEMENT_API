
import {prisma} from "./lib/prisma"

export async function CheckSchoolAdmin(school_admin_id: string) {

  const admin = await prisma.user.findUnique({
    where: {
      id: school_admin_id
    },
    select: {
      schoolId: true,
      role: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });

  if (!admin) {
    throw new Error("User does not exist.");
  }

  if (!admin.role?.id) {
    throw new Error("User does not have an assigned role.");
  }

  if (admin.role.name !== "SCHOOL_ADMIN") {
    throw new Error("Access denied. Only school administrators can perform this operation.");
  }

  if (!admin.schoolId) {
    throw new Error("Administrator is not linked to a school.");
  }

  return admin.schoolId;
}
