
import { Router } from "express";
import { RegistrationController } from "../controllers/schoolRegistrationControllers";
import upload from "../MiddleWares/UploadMiddleWare";

export const RegistrationRoutes = Router()

RegistrationRoutes.get("/schools", RegistrationController.GetAllRegistrations)

RegistrationRoutes.post(
  "/schools-register",
  upload.single("logo"),
  RegistrationController.CreateRegistration
);

RegistrationRoutes.get("/delete-schools-register", RegistrationController.DeleteSchools)

