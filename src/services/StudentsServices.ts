import { prisma } from "../lib/prisma";

export const StudentsServices = {

  async GetAllStudents(schoolId: string) {
    const students = await prisma.student.findMany({
      where: { schoolId },
     
      orderBy: {
        createdAt: "desc"
      }
    });

    return students;
  },

  async CreateStudent(data: any) {
    const {
      schoolId,
      firstName,
      middleName,
      lastName,
      dateOfBirth,
      gender,
      parentName,
      parentPhone,
      parentEmail,
      residentialAddress,
      schoolClassId,
      academicYear
    } = data;

    // 1. Check whether the school exists
    const school = await prisma.school.findUnique({
      where: { id: schoolId }
    });

    if (!school) {
      throw new Error("School does not exist.");
    }

    // 2. Check whether the class belongs to the school
    const schoolClass = await prisma.schoolClass.findFirst({
      where: {
        id: schoolClassId,
        schoolId
      }
    });

    if (!schoolClass) {
      throw new Error("This class does not exist in this school.");
    }

    // 3. Generate student number
    const currentYear = new Date().getFullYear();

    const totalStudents = await prisma.student.count({
      where: { schoolId }
    });

    const studentNumber = `BAD/${currentYear}/${String(totalStudents + 1).padStart(3, "0")}`;

    // 4. Create student and initial class history together
    const result = await prisma.$transaction(async (tx) => {

      const student = await tx.student.create({
        data: {
          studentNumber,
          firstName,
          middleName,
          lastName,
          dateOfBirth,
          gender,
          parentName,
          parentPhone,
          parentEmail,
          residentialAddress,
          schoolId,
          schoolClassId
        }
      });

      const classRecord = await tx.studentClassHistory.create({
        data: {
          studentId: student.id,
          schoolClassId,
          academicYear,
          startDate: new Date()
        }
      });

      return {
        student,
        classRecord
      };
    });

    return result;
  }

};