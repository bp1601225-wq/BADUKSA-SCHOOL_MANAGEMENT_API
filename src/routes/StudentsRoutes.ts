import { Router } from "express";
import { StudentsController } from "../controllers/StudentsController";

export const StudentRoutes = Router()

StudentRoutes.get("/students-list", StudentsController.GetAllStudents);

StudentRoutes.post("/register-students", StudentsController.CreateStudent);