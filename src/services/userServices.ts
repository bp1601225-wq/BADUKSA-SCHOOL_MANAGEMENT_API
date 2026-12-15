
import argon2 from "argon2";
import { randomUUID } from "crypto";
import { prisma } from "../lib/prisma";
import { UserRole } from "../../generated/prisma/enums";

const STAFF_ROLES: UserRole[] = [
UserRole.HEAD_TEACHER,
UserRole.TEACHER,
UserRole.ACCOUNTANT,
UserRole.SECRETARY,
UserRole.LIBRARIAN,
UserRole.STORE_KEEPER,
UserRole.PARENT,
];

export const UserService = {

async GetAllUser(){
  return prisma.user.findMany({
    select:{
      school:{
        select:{
          schoolType:true,
          name:true,
          email:true,
          phone:true,
        }
      },

      name:true,
      email:true,
      emailVerified:true,
      accountType:true,
      role:true
    }
  })
},



// Create School Admin Account
async SchoolAdminAccount(data: any) {
  const { name, email, password, schoolId } = data;

  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (existingUser) {
    throw new Error("Email is already registered.");
  }

  const school = await prisma.school.findUnique({
    where: { id: schoolId },
  });

  if (!school) {
    throw new Error("This school does not exist.");
  }

  if (school.status !== "ACTIVE" && school.status !== "PENDING") {
    throw new Error("This school cannot create an administrator account.");
  }

  const hashedPassword = await argon2.hash(password);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        id: randomUUID(),
        name,
        email: normalizedEmail,
        accountType: "SCHOOL_USER",
        role: UserRole.SCHOOL_ADMIN,
        schoolId: school.id,
      },
    });

    await tx.account.create({
      data: {
        id: randomUUID(),
        accountId: user.id,
        providerId: "credential",
        userId: user.id,
        password: hashedPassword,
      },
    });

    return user;
  });
},

// Create Staff Accounts
async CreateStaffAccounts(data: any) {
  const {
    school_admin_id,
    name,
    email,
    password,
    role,
  } = data;

  // 1. Find the school administrator
  const admin = await prisma.user.findUnique({
    where: { id: school_admin_id },
    select: {
      id: true,
      schoolId: true,
      role: true,
      accountType: true,
      isActive: true,
    },
  });

  // 2. Check if administrator exists
  if (!admin) {
    throw new Error("User does not exist.");
  }

  // 3. Check administrator account
  if (
    admin.role !== UserRole.SCHOOL_ADMIN ||
    admin.accountType !== "SCHOOL_USER"
  ) {
    throw new Error(
      // "Access denied. Only school administrators can create staff accounts."
    "Access Denied ..... "
    );
  }

  if (!admin.isActive) {
    throw new Error("This administrator account is inactive.");
  }

  // 4. Ensure administrator belongs to a school
  if (!admin.schoolId) {
    throw new Error("Administrator is not linked to a school.");
  }

  // 5. Validate selected role
  if (!Object.values(UserRole).includes(role)) {
    throw new Error("Invalid role selected.");
  }

  // 6. Prevent school administrators from creating privileged accounts
  if (!STAFF_ROLES.includes(role)) {
    throw new Error("You cannot assign this role.");
  }

  // 7. Normalize email
  const normalizedEmail = email.toLowerCase().trim();

  // 8. Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (existingUser) {
    throw new Error("Email is already registered.");
  }

  // 9. Hash password
  const hashedPassword = await argon2.hash(password);

  // 10. Create staff user and credential account
  return prisma.$transaction(async (tx) => {
    const newUser = await tx.user.create({
      data: {
        id: randomUUID(),
        name,
        email: normalizedEmail,
        accountType: "SCHOOL_USER",
        role: role as UserRole,
        schoolId: admin.schoolId!,
      },
    });

    await tx.account.create({
      data: {
        id: randomUUID(),
        accountId: newUser.id,
        providerId: "credential",
        userId: newUser.id,
        password: hashedPassword,
      },
    });

    return newUser;
  });
},
};
