
import { Request, Response } from "express";
import { AdmissionServices } from "../services/AdmissionServices";
import { CreateAdmissionSchema } from "../validations/joi_admission_schema";
import { StudentEnrollmentSchema } from "../validations/joi_student_schema";

export const AdmissionController = {


async GetAmissionByNameForApplicationControlle(req:Request, res:Response){

try {
    const SchoolName = req.query.SchoolName as string | undefined;


  console.log(`school name is`, SchoolName)

  const Results = await AdmissionServices.GetAmissionByNameForApplication(SchoolName)

  return res.status(200).json({
    message:"Shool Retreived succesfully",
    data:Results
  })

} catch (error:any){
  console.error(error)

  return res.status(500).json({
    message:"Failed to load schools",
    error:error.message
  })
}

},


async GetSPublicSchoolById(req: Request, res: Response) {
  try {
    const schoolId = req.params.id as string;

    const school = await AdmissionServices.GetSPublicSchoolById(schoolId);

    return res.status(200).json({
      message: "School retrieved successfully",
      data: school
    });

  } catch (error: any) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to retrieve school.",
      error: error.message
    });
  }
},


  async GetAllAdmissionsController(req:Request, res:Response){
    try {

const schoolId = req.query.schoolId  as any

const outgoingData = await AdmissionServices.GetAllAdmissions(schoolId)

return res.status(200).json({
  message:"Data sucessfully fetched",
  data:outgoingData
})

    } catch (error:any){
console.error(error)
return res.status(500).json({
  message:"failed to fetch admission record",
  error:error.message
})    

}
  },

  async CreateAdmission(req: Request, res: Response) {
    try {
      const incomingData = req.body;

      // Validate incoming data
      const { error, value } = CreateAdmissionSchema.validate(incomingData, {
        abortEarly: true
      });

      if (error) {
        return res.status(400).json({
          message: "Invalid admission information.",
          error: error.details[0].message
        });
      }

      // Create admission
      const admission = await AdmissionServices.CreateAdmission(value);

      return res.status(201).json({
        message: "Admission application submitted successfully.",
        data: admission
      });

    } catch (error: any) {
      return res.status(500).json({
        message: error.message || "Failed to submit admission application."
      });
    }
  },

async ApproveAdmissions(req: Request, res: Response) {
  try {
    const admissionId = req.params.admissionId as any;
    const schoolId = req.body.schoolId;

    const approval = await AdmissionServices.ApproveAdmission(
      admissionId,
      schoolId
    );

    return res.status(200).json({
      message: "Admission approved successfully.",
      data: approval
    });

  } catch (error: any) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to approve admission.",
      error: error.message
    });
  }
},

async RejectAdmission(req: Request, res: Response) {
  try {
    const admissionId = req.params.admissionId as any;
    const schoolId = req.body.schoolId;

    const rejection = await AdmissionServices.RejectAdmission(
      admissionId,
      schoolId
    );

    return res.status(200).json({
      message: "Admission rejected successfully.",
      data: rejection
    });

  } catch (error: any) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to reject admission.",
      error: error.message
    });
  }
},

  async StudentEnrollment(req: Request, res: Response) {
    try {

      const incomingData = req.body;

      // Validate incoming data
      const { error, value } = StudentEnrollmentSchema.validate(incomingData, {
        abortEarly: false
      });

      if (error) {
        return res.status(400).json({
          message: "Validation failed.",
          errors: error.details.map((detail) => detail.message)
        });
      }

      // Call enrollment service
      const student = await AdmissionServices.StudentEnrollment(value);

      return res.status(201).json({
        message: "Student enrolled successfully.",
        data: student
      });

    } catch (error: any) {
      console.error(error);

      return res.status(500).json({
        message: "Failed to enroll student.",
        error: error.message
      });
    }
  },

async RetreiveApplicationDetailsSController(req: Request, res: Response) {
  try {
    const ApplicationNumber = req.query.ApplicationNumber as string;

    if (!ApplicationNumber) {
      return res.status(400).json({
        message: "Application Number required",
      });
    }

    const Retrieval =
      await AdmissionServices.RetreiveApplicationDetailsService(
        ApplicationNumber
      );

    if (!Retrieval) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json({
      message: "Application Retrieved Successfully",
      data: Retrieval,
    });

  } catch (error: any) {
    console.error(error);

    return res.status(500).json({
      message: "Network Error",
      error: error.message,
    });
  }
}
};



