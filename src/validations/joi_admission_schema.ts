import Joi from "joi";

export const CreateAdmissionSchema = Joi.object({

  schoolId: Joi.string()
    .required()
    .messages({
      "string.empty": "School name is required.",
      "any.required": "School name is required."
    }),

  applicantName: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "Applicant name is required.",
      "any.required": "Applicant name is required."
    }),

  dateOfBirth: Joi.date()
    .iso()
    .less("now")
    .required()
    .messages({
      "date.base": "Date of birth must be a valid date.",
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
    .email()
    .trim()
    .allow("", null)
    .optional()
    .messages({
      "string.email": "Enter a valid parent email address."
    }),

  previousSchool: Joi.string()
    .trim()
    .max(150)
    .allow("", null)
    .optional(),

  appliedClassId: Joi.string()
    .allow("", null)
    .optional()

});


