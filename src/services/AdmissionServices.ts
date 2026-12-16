
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../lib/prisma";
import { generateApplicationNumber, generateParentAccessId } from "../../utils";
import argon2 from "argon2";

export const AdmissionServices = {


  async GetAmissionByNameForApplication(SchoolName?: string) {

    // if (!SchoolName) {
    //   throw new Error("School Name is required")
    // }

    // const normalizedSchool = SchoolName.trim()

    return prisma.school.findMany({
     
  where: {
      name: SchoolName || undefined,
    },

      select: {
        id:true,
        name: true,
        email: true,
        phone: true,
        country: true,
        address: true,
        logo: true
      }
    })

  },


  async GetSPublicSchoolById(shoolId?:string){
  
    const school = await prisma.school.findUnique({
      where:{
        id:shoolId
      },

      select:{
        id:true,
        name:true,
        logo:true,
        schoolType:true,
        country:true
      }
    })

    if (!school){
      throw new Error ("This school does not exists in our catalog")
    }


return school
    
  },



  async GetAllAdmissions(schoolId: string) {
    return prisma.admission.findMany({
      where: {
        schoolId
      },

      orderBy: {
        createdAt: "desc"
      }
    })
  },

  // Apply admission 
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
      },

      select:{
        id:true,
        name:true,
        email:true,
        phone:true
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
         applicationNumber: generateApplicationNumber(),
         parentAccessId:generateParentAccessId(),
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



    return {
      ...admission,
      schoolName:school.name,
      schoolEmail:school.email,
      SchoolPhone:school.phone
    }
  },


  async ApproveAdmission(admissionId: string, schoolId: string) {

    const admission = await prisma.admission.findFirst({
      where: {
        id: admissionId,
        schoolId
      }
    });

    if (!admission) {
      throw new Error("Admission application not found.");
    }

    if (admission.status !== "PENDING") {
      throw new Error("This application has already been reviewed.");
    }

    return await prisma.admission.update({
      where: {
        id: admissionId
      },
      data: {
        status: "APPROVED"
      }
    });
  },

  async RejectAdmission(admissionId: string, schoolId: string) {

    const admission = await prisma.admission.findFirst({
      where: {
        id: admissionId,
        schoolId
      }
    });

    if (!admission) {
      throw new Error("Admission application not found.");
    }

    if (admission.status !== "PENDING") {
      throw new Error("This application has already been reviewed.");
    }

    return await prisma.admission.update({
      where: {
        id: admissionId
      },
      data: {
        status: "REJECTED"
      }
    });
  },

  async StudentEnrollment(data: any) {
    const { schoolId, admissionId, schoolClassId, academicYear } = data;

    // 1. Check if admission exists and belongs to the school
    const admission = await prisma.admission.findFirst({
      where: {
        id: admissionId,
        schoolId
      }
    });

    if (!admission) {
      throw new Error("This admission record does not exist.");
    }

    // 2. Check admission status
    if (admission.status !== "APPROVED") {
      throw new Error("Only approved applicants can be enrolled.");
    }

    // 3. Check whether applicant is already enrolled
    const existingStudent = await prisma.student.findUnique({
      where: { admissionId }
    });

    if (existingStudent) {
      throw new Error("This applicant has already been enrolled.");
    }

    // 4. Check whether class exists and belongs to the school
    const isClassExists = await prisma.schoolClass.findFirst({
      where: {
        id: schoolClassId,
        schoolId
      }
    });

    if (!isClassExists) {
      throw new Error("This class does not exist in this school.");
    }

    // 5. Generate student number
    const currentYear = new Date().getFullYear();

    const totalStudents = await prisma.student.count({
      where: { schoolId }
    });

    const studentNumber = `BAD/${currentYear}/${String(totalStudents + 1).padStart(3, "0")}`;

    // 6. Create student and class history in one transaction
    const result = await prisma.$transaction(async (tx) => {

      const nameParts = admission.applicantName.trim().split(/\s+/);

      const student = await tx.student.create({
        data: {
          studentNumber,

          firstName: nameParts[0],
          middleName: nameParts.length > 2
            ? nameParts.slice(1, -1).join(" ")
            : null,
          lastName: nameParts.length > 1
            ? nameParts[nameParts.length - 1]
            : null,

          dateOfBirth: admission.dateOfBirth,
          gender: admission.gender,

          parentName: admission.parentName,
          parentPhone: admission.parentPhone,
          parentEmail: admission.parentEmail,

          admissionId,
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
  },

async RetreiveApplicationDetailsService(ApplicationNumber: string) {
  if (!ApplicationNumber) {
    throw new Error("Application Number required");
  }

  return prisma.admission.findUnique({
    where: {
      applicationNumber: ApplicationNumber,
    },
    select: {
      applicantName: true,
      gender: true,
      // dateOfBirth: true,
      status: true,
    },
  });
},

// Creates a parent PIN
async CreatesParentPinService(data: any) {

  const admission = await prisma.admission.findFirst({
    where: {
      OR: [
        { applicationNumber: data.AccessId },
        { parentAccessId: data.AccessId },
      ],
    },
    select: {
      id: true,
      parentName: true,
      parentPinHash: true,
    },
  });

  if (!admission) {
    throw new Error(
      "No such records exist. If you think this is a mistake, contact the school."
    );
  }

  if (admission.parentPinHash) {
    throw new Error(
      "You are not allowed to create two PINs. A PIN has already been created for you."
    );
  }

  const hashedPin = await argon2.hash(data.pinNumber);

  return await prisma.admission.update({
    where: {
      id: admission.id,
    },
    data: {
      parentPinHash: hashedPin,
    },
  });
}



};

