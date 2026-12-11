
import argon2 from "argon2";
import { randomUUID } from "crypto";
import { prisma } from "../lib/prisma";

export const UserService = {

  // Create School Admin Account
  async SchoolAdminAccount(data: any) {
    const { name, email, password, schoolId } = data;

    const hashedPassword = await argon2.hash(password);

    return prisma.$transaction(async (tx) => {

      // Find school
      const school = await tx.school.findUnique({
        where: { id: schoolId },
      });

      if (!school) {
        throw new Error("This school does not exist.");
      }

      // Find school's administrator role
      const role = await tx.schoolRole.findUnique({
        where: {
          schoolId_name: {
            schoolId,
            name: "SCHOOL_ADMIN",
          },
        },
      });

      if (!role) {
        throw new Error("School administrator role not found.");
      }

      // Create user
      const user = await tx.user.create({
        data: {
          id: randomUUID(),
          name,
          email: email.toLowerCase().trim(),
          accountType: "SCHOOL_USER",
          schoolId: school.id,
          roleId: role.id,
        },
      });

      // Create credential account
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
      roleId
    } = data;

    // 1. Find the school administrator
    const isAdmin = await prisma.user.findUnique({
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

    // 2. Check if administrator exists
    if (!isAdmin) {
      throw new Error("User does not exist.");
    }

    // 3. Check if administrator has a role
    if (isAdmin.role?.id == null) {
      throw new Error("User does not have an assigned role.");
    }

    // 4. Check if user is SCHOOL_ADMIN
    if (isAdmin.role.name !== "SCHOOL_ADMIN") {
      throw new Error("Access denied. Only school administrators can create staff accounts.");
    }

    // 5. Ensure administrator belongs to a school
    if (!isAdmin.schoolId) {
      throw new Error("Administrator is not linked to a school.");
    }

    // 6. Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // 7. Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: {
        email: normalizedEmail
      }
    });

    if (existingUser) {
      throw new Error("Email is already registered.");
    }

    // 8. Verify role belongs to administrator's school
    const role = await prisma.schoolRole.findFirst({
      where: {
        id: roleId,
        schoolId: isAdmin.schoolId
      }
    });

    if (!role) {
      throw new Error("Invalid role selected for this school.");
    }

    // 9. Hash password
    const hashedPassword = await argon2.hash(password);

    // 10. Create staff user and credential account
    const staff = await prisma.$transaction(async (tx) => {

      const newUser = await tx.user.create({
        data: {
          id: randomUUID(),
          name,
          email: normalizedEmail,
          accountType: "SCHOOL_USER",
          schoolId: isAdmin.schoolId!,
          roleId: role.id,
        }
      });

      await tx.account.create({
        data: {
          id: randomUUID(),
          accountId: newUser.id,
          providerId: "credential",
          userId: newUser.id,
          password: hashedPassword,
        }
      });

      return newUser;
    });

    return staff;
  },




  async CreateRole(data: any) {

    const {
      school_admin_id,
      name,
      description
    } = data;

    // 1. Find the school administrator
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

    // 2. Check if administrator exists
    if (!admin) {
      throw new Error("Administrator does not exist.");
    }

    // 3. Check if administrator has an assigned role
    if (!admin.role?.id) {
      throw new Error("Administrator does not have an assigned role.");
    }

    // 4. Check if administrator is SCHOOL_ADMIN
    if (admin.role.name !== "SCHOOL_ADMIN") {
      throw new Error("Access denied. Only school administrators can create roles.");
    }

    // 5. Check if administrator is linked to a school
    if (!admin.schoolId) {
      throw new Error("Administrator is not linked to a valid school.");
    }

    // 6. Normalize role name
    const normalizedName = name.trim().toUpperCase();

    // 7. Check if role already exists in this school
    const existingRole = await prisma.schoolRole.findUnique({
      where: {
        schoolId_name: {
          schoolId: admin.schoolId,
          name: normalizedName
        }
      }
    });

    if (existingRole) {
      throw new Error("This role already exists in your school.");
    }

    // 8. Create role
    const roleCreate = await prisma.schoolRole.create({
      data: {
        name: normalizedName,
        description: description?.trim() || null,
        isSystem: false,
        schoolId: admin.schoolId
      }
    });

    return roleCreate;
  }


};
