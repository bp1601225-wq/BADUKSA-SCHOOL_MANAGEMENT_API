
import { Request, Response } from "express";
import { AdmissionServices } from "../services/AdmissionServices";
import { CreateAdmissionSchema } from "../validations/joi_admission_schema";

export const AdmissionController = {

  async CreateAdmission(req: Request, res: Response) {
    try {
      const incomingData = req.body;

      // Validate incoming data
      const { error, value } = CreateAdmissionSchema.validate(incomingData, {
        abortEarly: true
      });

      if (error) {
        return res.status(400).json({
          message: "Invalid admission information.",
          error: error.details[0].message
        });
      }

      // Create admission
      const admission = await AdmissionServices.CreateAdmission(value);

      return res.status(201).json({
        message: "Admission application submitted successfully.",
        data: admission
      });

    } catch (error: any) {
      return res.status(500).json({
        message: error.message || "Failed to submit admission application."
      });
    }
  }

};
