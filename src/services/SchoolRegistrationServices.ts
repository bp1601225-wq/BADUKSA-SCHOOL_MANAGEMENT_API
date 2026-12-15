
import { generateApplicationNumber, generateSlug } from "../../utils";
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

  // Claim School
  async ClaimSchool(data: any) {
    const { registrationNumber, SchoolEmail } = data;

    if (!registrationNumber || !SchoolEmail) {
      throw new Error("Registration number and school email are required.");
    }

    const school = await prisma.school.findFirst({
      where: {
        registrationNumber: registrationNumber.trim(),
        email: SchoolEmail.trim().toLowerCase(),
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        registrationNumber: true,
        status: true,
        schoolType:true,
      },
    });

    if (!school) {
      throw new Error("This record does not exists, if you think this is a mistake, contact the developer");
    }

    const existingAdmin = await prisma.user.findFirst({
  where: {
    schoolId: school.id,
    accountType: "SCHOOL_USER",
  },
});

if (existingAdmin) {
  throw new Error(
    "An administrator account has already been created for this school. Please proceed to login."
  );
}

    return school;
  },

  // Register School
  async RegisterSchools(data: any) {
    const baseSlug = generateSlug(data.name);

    let slug = baseSlug;
    let counter = 1;

    while (await prisma.school.findUnique({ where: { slug } })) {
      counter++;
      slug = `${baseSlug}-${counter}`;
    }

    const school = await prisma.school.create({
      data: {
        ...data,
        email: data.email.trim().toLowerCase(),
        slug,
        registrationNumber: generateApplicationNumber(),
      },
    });

    return { school };
  },

  // Delete All Schools
  async DeleteSchools() {
    return prisma.school.deleteMany();
  },
};
