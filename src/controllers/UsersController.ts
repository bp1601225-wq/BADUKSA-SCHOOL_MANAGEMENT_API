
import { Request, Response } from "express";
import { UserService } from "../services/userServices";
import { CreateRoleSchema, CreateStaffSchema, CreateUserSchema } from "../validations/joi_Admin_Accounts_schema";
import { userSchema } from "better-auth";

export const UserRegistrationController = {

  async SchoolAdminAccountController(req: Request, res: Response) {
    try {
      const incomingData = req.body;

      // Validate incoming data
      const { error, value } = CreateUserSchema.validate(incomingData, {
        abortEarly: false,
      });

      if (error) {
        return res.status(400).json({
          message: "Please check the required fields",
          errors: error.details.map((item) => item.message),
        });
      }

      // Create administrator
      const data = await UserService.SchoolAdminAccount(value);

      return res.status(201).json({
        message: "School administrator created successfully",
        data,
      });

    } catch (error: any) {
      console.error("CreateUser Error:", error);

      return res.status(500).json({
        message: "Failed to create school administrator",
        error: error.message,
      });
    }
  },

 async CreateStaffAccounts(req: Request, res: Response) {
  try {
    const incomingData = req.body;

    // Validate with Joi
    const { error, value } = CreateStaffSchema.validate(incomingData, {
      abortEarly: true
    });

    if (error) {
      return res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((err) => err.message)
      });
    }

    // Call the service
    const data = await UserService.CreateStaffAccounts(value);

    return res.status(201).json({
      message: "Staff account created successfully",
      data
    });

  } catch (error: any) {
    console.log(error);

    return res.status(500).json({
      message: "Failed to create user",
      err: error.message
    });
  }
},

// async CreateRoles(req: Request, res: Response) {
//   try {

//     const incomingData = req.body;

//     const { error, value } = CreateRoleSchema.validate(incomingData, {
//       abortEarly: false
//     });

//     if (error) {
//       return res.status(400).json({
//         message: "Failed to create role",
//         errors: error.details.map((err) => err.message)
//       });
//     }

//     // Call the service
//     const data = await UserService.CreateRole(value);

//     // Return actual database record
//     return res.status(201).json({
//       message: "Role created successfully",
//       data
//     });

//   } catch (error: any) {

//     console.log(error);

//     return res.status(500).json({
//       message: "Failed to create role",
//       error: error.message
//     });

//   }
// }


};
