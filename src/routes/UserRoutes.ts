
import { Router } from "express";
import { UserRegistrationController } from "../controllers/UsersController";

const UserRoutes = Router();

UserRoutes.post(
  "/register",
  UserRegistrationController.SchoolAdminAccountController
);

export default UserRoutes;
