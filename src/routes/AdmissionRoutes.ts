
import { Router } from "express";
import { AdmissionController } from "../controllers/AdmissionController";

const AdmissionRoutes = Router();

AdmissionRoutes.post("/apply-school-admissions", AdmissionController.CreateAdmission);

AdmissionRoutes.get("/load-all-schools-for-admissions", AdmissionController.GetAmissionByNameForApplicationControlle);


AdmissionRoutes.get(
  "/school/:id",
  AdmissionController.GetSPublicSchoolById
);
AdmissionRoutes.get(
  "/school-admissions",
  AdmissionController.GetAllAdmissionsController
);

AdmissionRoutes.get("/retrieve-details", AdmissionController.RetreiveApplicationDetailsSController)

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

export default AdmissionRoutes;
