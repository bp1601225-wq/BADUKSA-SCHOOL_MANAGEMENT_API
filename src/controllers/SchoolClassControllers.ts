import { Request, Response } from "express";
import { SchoolClassServices } from "../services/school_class_services";
import { CreateSchoolClassSchema } from "../validations/joi_school_class_schema";
import { UserService } from "../services/userServices";


export const SchoolClassControllers = {



async CreateSchoolClass(req:Request, res:Response){
    try {

const incomingData = req.body

const {error, value}  = CreateSchoolClassSchema.validate(incomingData,{
    abortEarly:false
})


if (error){
    res.status(400).json({
        message:"validation failed",
        error:error.details.map((error)=>error.message)
    })
}

const finalData = await SchoolClassServices.CreateClasses(value)

return res.status(200).json({
    message:"classes created succesfully",
    data:finalData
})


    } catch (error:any){
        console.log(error)

        res.status(500).json({
            message:"failed to create class",
            error:error.message
        })
    }
}







}