
import { Router } from "express";
import { RegistrationController } from "../controllers/schoolRegistrationControllers";

export const RegistrationRoutes = Router()

RegistrationRoutes.get("/schools", RegistrationController.GetAllRegistrations)
RegistrationRoutes.post("/schools-register", RegistrationController.CreateRegistration)

RegistrationRoutes.get("/delete-schools-register", RegistrationController.DeleteSchools)

