import { Router } from "express";
import { SchoolClassControllers } from "../controllers/SchoolClassControllers";

export const SchoolClassesRoutes = Router()

SchoolClassesRoutes.post("/school-classes", SchoolClassControllers.CreateSchoolClass)