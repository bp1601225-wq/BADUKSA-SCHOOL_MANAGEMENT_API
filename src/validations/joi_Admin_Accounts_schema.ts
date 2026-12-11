
import Joi from "joi";

export const CreateUserSchema = Joi.object({

  name: Joi.string().trim().required(),

  email: Joi.string().email().trim().required(),

  password: Joi.string().min(8).required(),

  schoolId: Joi.string().trim().required().messages({
    "any.required":"Provide your school name identity",
    "string.empty":"Provide your school name identity",

  }),
});


// School Staff Accouints



export const CreateStaffSchema = Joi.object({

school_admin_id: Joi.string().trim().required(),


  name: Joi.string().trim().required(),

  email: Joi.string().email().trim().required(),

  password: Joi.string().min(8).required(),

  roleId: Joi.string().trim().required().messages({
    "any.required":"provide a role name",
    "string.empty":"provide a role name",

  }),
});




export const CreateRoleSchema = Joi.object({
  school_admin_id: Joi.string()
    .required()
    .messages({
      "string.empty": "School administrator name is required.",
      "any.required": "School administrator name is required."
    }),

  name: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "Role name is required.",
      "string.min": "Role name must contain at least 5 characters.",
      "string.max": "Role name cannot exceed 50 characters.",
      "any.required": "Role name is required."
    }),

  description: Joi.string()
    .trim()
    .max(255)
    .allow("", null)
    .optional()
    .messages({
      "string.max": "Role description cannot exceed 255 characters."
    })
});
