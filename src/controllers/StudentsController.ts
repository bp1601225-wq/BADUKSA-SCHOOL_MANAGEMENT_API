import { Request, Response } from "express";
import { StudentsServices } from "../services/StudentsServices";
import { CreateStudentSchema } from "../validations/joi_student_schema";

export const StudentsController = {


async GetAllStudents(req: Request, res: Response) {
  try {
    const schoolId = req.query.schoolId as string;

    if (!schoolId) {
      return res.status(400).json({
        message: "School ID is required."
      });
    }

    const students = await StudentsServices.GetAllStudents(schoolId);

    return res.status(200).json({
      message: "Students retrieved successfully.",
      total: students.length,
      data: students
    });

  } catch (error: any) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to retrieve students.",
      error: error.message
    });
  }
},




  async CreateStudent(req: Request, res: Response) {
    try {
      const incomingData = req.body;

      const { error, value } = CreateStudentSchema.validate(incomingData, {
        abortEarly: false
      });

      if (error) {
        return res.status(400).json({
          message: "Validation failed.",
          errors: error.details.map((detail) => detail.message)
        });
      }

      const student = await StudentsServices.CreateStudent(value);

      return res.status(201).json({
        message: "Student registered successfully.",
        data: student
      });

    } catch (error: any) {
      console.error(error);

      return res.status(500).json({
        message: "Failed to register student.",
        error: error.message
      });
    }
  }



}