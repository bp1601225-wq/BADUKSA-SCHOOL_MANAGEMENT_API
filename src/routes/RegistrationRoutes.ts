
import { Router } from "express";
import { RegistrationController } from "../controllers/schoolRegistrationControllers";
import upload from "../MiddleWares/UploadMiddleWare";
import { ClaimSchoolRateLimiter } from "../MiddleWares/RateLimitting";

export const RegistrationRoutes = Router()

RegistrationRoutes.get("/schools", RegistrationController.GetAllRegistrations)

RegistrationRoutes.post("/claim-school", 
  ClaimSchoolRateLimiter,
  RegistrationController.ClaimSchool)


RegistrationRoutes.post(
  "/schools-register",
  ClaimSchoolRateLimiter,
  upload.single("logo"),
  RegistrationController.CreateRegistration
);

RegistrationRoutes.get("/delete-schools-register", RegistrationController.DeleteSchools)

