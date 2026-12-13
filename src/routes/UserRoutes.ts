
import { Router } from "express";
import { UserRegistrationController } from "../controllers/UsersController";

const UserRoutes = Router();

UserRoutes.post(
  "/school-admin-account",
  UserRegistrationController.SchoolAdminAccountController
);


UserRoutes.post("/create-accounts",
    UserRegistrationController.CreateStaffAccounts
)


// UserRoutes.post("/create-roles",UserRegistrationController.CreateRoles)

export default UserRoutes;
