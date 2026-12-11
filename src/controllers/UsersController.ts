
import { Request, Response } from "express";
import { UserService } from "../services/userServices";
import { CreateRoleSchema, CreateUserSchema } from "../validations/joi_Admin_Accounts_schema";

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

  async CreateStaffAccounts(req:Request, res:Response){
    try{

const incomingData = req.body

// validate with joi

const {error, value} = CreateRoleSchema.validate(incomingData,{
  abortEarly:true
})


if (error){
  return res.status(500).json({
    message:"Validation failed",
    error:error.details.map((errors)=>{
      errors.message
    })
  })
}


return res.status(200).json({
  message:"Account created sucessfully",
  data:value
})

    } catch (error:any){

      console.log(error)
    
      return res.status(500).json({
        message:"failed to create users",
        err:error.message
      })
    
    }


  }

};
