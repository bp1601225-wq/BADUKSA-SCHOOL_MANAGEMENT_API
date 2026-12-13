
import { Router } from "express";
import { AdmissionController } from "../controllers/AdmissionController";

const AdmissionRoutes = Router();

AdmissionRoutes.post("/admissions", AdmissionController.CreateAdmission);

AdmissionRoutes.get("/admissions-apply", AdmissionController.GetAmissionByNameForApplicationControlle);


AdmissionRoutes.get(
  "/school/:id",
  AdmissionController.GetSPublicSchoolById
);
AdmissionRoutes.get(
  "/school-admissions",
  AdmissionController.GetAllAdmissionsController
);
export default AdmissionRoutes;


AdmissionRoutes.patch(
  "/admissions/:admissionId/approve",
  AdmissionController.ApproveAdmissions
);

AdmissionRoutes.patch(
  "/admissions/:admissionId/reject",
  AdmissionController.RejectAdmission
);

AdmissionRoutes.post(
  "/enroll-students",
AdmissionController.StudentEnrollment
);