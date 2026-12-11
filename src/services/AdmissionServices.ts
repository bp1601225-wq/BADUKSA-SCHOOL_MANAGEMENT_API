
import { prisma } from "../lib/prisma";

export const AdmissionServices = {


    async CreateAdmission(data: any) {
    const {
      schoolId,
      applicantName,
      dateOfBirth,
      gender,
      parentName,
      parentPhone,
      parentEmail,
      previousSchool,
      appliedClassId
    } = data;

    // Check whether the school exists
    const school = await prisma.school.findUnique({
      where: {
        id: schoolId
      }
    });

    if (!school) {
      throw new Error("School does not exist.");
    }

    // If a class was selected, check that it belongs to this school
    if (appliedClassId) {
      const schoolClass = await prisma.schoolClass.findFirst({
        where: {
          id: appliedClassId,
          schoolId
        }
      });

      if (!schoolClass) {
        throw new Error("Selected class does not exist in this school.");
      }
    }

    // Create the admission application
    const admission = await prisma.admission.create({
      data: {
        applicantName,
        dateOfBirth,
        gender,
        parentName,
        parentPhone,
        parentEmail,
        previousSchool,
        appliedClassId: appliedClassId || null,
        schoolId
      }
    });

    return admission;
  }
};
