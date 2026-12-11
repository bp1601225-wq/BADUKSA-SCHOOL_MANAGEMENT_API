import Joi from "joi";

export const CreateSchoolClassSchema = Joi.object({
  school_admin_id: Joi.string()
    .required()
    .messages({
      "string.empty": "School administrator info required.",
      "any.required": "School administrator info is required."
    }),

  name: Joi.string()
    .trim()
    .uppercase()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "Class name is required.",
      "string.min": "Class name must contain at least 2 characters.",
      "string.max": "Class name cannot exceed 50 characters.",
      "any.required": "Class name is required."
    }),

  description: Joi.string()
    .trim()
    .max(255)
    .allow("", null)
    .optional()
    .messages({
      "string.max": "Description cannot exceed 255 characters."
    })
});