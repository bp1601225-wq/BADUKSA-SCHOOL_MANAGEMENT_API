import Joi from "joi";

export const StudentEnrollmentSchema = Joi.object({

  schoolId: Joi.string()
    .trim()
    .required()
    .messages({
      "string.empty": "School ID is required.",
      "any.required": "School ID is required."
    }),

  admissionId: Joi.string()
    .trim()
    .required()
    .messages({
      "string.empty": "Admission ID is required.",
      "any.required": "Admission ID is required."
    }),

  schoolClassId: Joi.string()
    .trim()
    .required()
    .messages({
      "string.empty": "School class ID is required.",
      "any.required": "School class ID is required."
    }),

    academicYear: Joi.string()
  .trim()
  .pattern(/^\d{4}\/\d{4}$/)
  .required()
  .messages({
    "string.empty": "Academic year is required.",
    "string.pattern.base": "Academic year must follow the format 2026/2027.",
    "any.required": "Academic year is required."
  })

});




export const CreateStudentSchema = Joi.object({

  schoolId: Joi.string()
    .trim()
    .required()
    .messages({
      "string.empty": "School ID is required.",
      "any.required": "School ID is required."
    }),

  admissionId: Joi.string()
    .trim()
    .allow("", null)
    .optional(),

  firstName: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "First name is required.",
      "any.required": "First name is required."
    }),

  middleName: Joi.string()
    .trim()
    .max(50)
    .allow("", null)
    .optional(),

  lastName: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "Last name is required.",
      "any.required": "Last name is required."
    }),

  dateOfBirth: Joi.date()
    .iso()
    .less("now")
    .required()
    .messages({
      "date.base": "Enter a valid date of birth.",
      "date.less": "Date of birth must be in the past.",
      "any.required": "Date of birth is required."
    }),

  gender: Joi.string()
    .valid("MALE", "FEMALE")
    .required()
    .messages({
      "any.only": "Gender must be MALE or FEMALE.",
      "any.required": "Gender is required."
    }),

  parentName: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "Parent or guardian name is required.",
      "any.required": "Parent or guardian name is required."
    }),

  parentPhone: Joi.string()
    .trim()
    .min(7)
    .max(20)
    .required()
    .messages({
      "string.empty": "Parent phone number is required.",
      "any.required": "Parent phone number is required."
    }),

  parentEmail: Joi.string()
    .trim()
    .email()
    .allow("", null)
    .optional()
    .messages({
      "string.email": "Enter a valid parent email address."
    }),

  residentialAddress: Joi.string()
    .trim()
    .max(255)
    .allow("", null)
    .optional(),

  schoolClassId: Joi.string()
    .trim()
    .required()
    .messages({
      "string.empty": "School class ID is required.",
      "any.required": "School class ID is required."
    }),

  academicYear: Joi.string()
    .trim()
    .pattern(/^\d{4}\/\d{4}$/)
    .required()
    .messages({
      "string.empty": "Academic year is required.",
      "string.pattern.base": "Academic year must follow the format 2026/2027.",
      "any.required": "Academic year is required."
    })

});