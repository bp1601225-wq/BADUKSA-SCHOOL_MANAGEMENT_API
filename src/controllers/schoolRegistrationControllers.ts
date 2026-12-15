
import { Request, Response } from "express";
import { RegistrationService } from "../services/SchoolRegistrationServices";
import { RegisterSchema } from "../validations/joi_school_registration_schema";

export const RegistrationController = {

  async GetAllRegistrations(req: Request, res: Response) {
    try {
      const data = await RegistrationService.GetAllSchools();

      return res.status(200).json({
        message: "Schools retrieved successfully",
        data,
      });

    } catch (error) {
      console.error("GetAllRegistrations Error:", error);

      return res.status(500).json({
        message: "Failed to retrieve school registrations",
      });
    }
  },

async CreateRegistration(req: Request, res: Response) {
  try {
    const incomingData = {
      ...req.body,
      logo: req.file ? `/uploads/${req.file.filename}` : "",
    };

    console.log("Incoming data:", incomingData);

    const { error, value } = RegisterSchema.validate(incomingData, {
      abortEarly: false,
    });

    if (error) {
      return res.status(400).json({
        message: "Please check all required fields",
        errors: error.details.map((item) => item.message),
      });
    }

    const data = await RegistrationService.RegisterSchools(value);

    return res.status(201).json({
      message: "School registered successfully",
      data,
    });

  } catch (error: any) {
    console.error("CreateRegistration Error:", error);

    return res.status(500).json({
      message: "Failed to register school",
      error: error.message,
    });
  }
},


async ClaimSchool(req: Request, res: Response) {
  try {
    const incomingData = req.body

    const Data = await RegistrationService.ClaimSchool(incomingData)

  
return res.status(200).json({
  message:"School Claimed Succesfully",
  data:Data
})


  } catch (error: any) {
    console.error("Claiming Error:", error);

    return res.status(500).json({
      // message: "Failed to claim school",
      error: error.message,
    });
  }
},



  async DeleteSchools(req: Request, res: Response){
 await RegistrationService.DeleteSchools()

 return res.status(200).json({
    message:"schools deleted sucecssgully"
 })
  }
};
