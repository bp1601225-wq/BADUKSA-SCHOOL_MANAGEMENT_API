
import { generateSlug } from "../../utils";
import { prisma } from "../lib/prisma";

export const RegistrationService = {
  // Get All Schools
  GetAllSchools() {
    return prisma.school.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        email: true,
        phone: true,
        logo: true,
        schoolType: true,
        country: true,
        region: true,
        city: true,
        address: true,
        status: true,
        profileCompleted: true,
        createdAt: true,
        updatedAt: true,

        _count: {
          select: {
            users: true,
            classes: true,
            admissions: true,
            students: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  },

  // Register School
  async RegisterSchools(data: any) {
    const baseSlug = generateSlug(data.name);

    let slug = baseSlug;
    let counter = 1;

    while (
      await prisma.school.findUnique({
        where: { slug },
      })
    ) {
      counter++;
      slug = `${baseSlug}-${counter}`;
    }

    const school = await prisma.school.create({
      data: {
        ...data,
        slug,
      },
    });

    return {
      school,
    };
  },

  // Delete All Schools
  async DeleteSchools() {
    return prisma.school.deleteMany();
  },
};
