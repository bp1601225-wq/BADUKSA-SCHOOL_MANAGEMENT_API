
import { Router } from "express";
import { AdmissionController } from "../controllers/AdmissionController";

const AdmissionRoutes = Router();

AdmissionRoutes.post("/admissions", AdmissionController.CreateAdmission);

export default AdmissionRoutes;
