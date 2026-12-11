import e from "express";
import { generateSlug } from "../../utils";
import { prisma } from "../lib/prisma";

export const RegistrationService = {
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

      roles: {
        select: {
          id: true,
          name: true,
          description: true,
          isSystem: true,
          createdAt: true,
          updatedAt: true,
        },
      },

      _count: {
        select: {
          users: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
},

 async RegisterSchools(data: any) {
  const baseSlug = generateSlug(data.name);

  let slug = baseSlug;
  let counter = 1;

  while (await prisma.school.findUnique({
    where: { slug },
  })) {
    counter++;
    slug = `${baseSlug}-${counter}`;
  }

  return prisma.$transaction(async (tx) => {

    // Create the school first
    const school = await tx.school.create({
      data: {
        ...data,
        slug,
      },
    });

    // Create the default administrator role
    const role = await tx.schoolRole.create({
      data: {
        name: "SCHOOL_ADMIN",
        description: "Full administrative control of the school",
        isSystem: true,
        schoolId: school.id,
      },
    });

    return {
      school,
      role,
    };
  });
},

  async DeleteSchools(){
    return prisma.school.deleteMany()
  }
};