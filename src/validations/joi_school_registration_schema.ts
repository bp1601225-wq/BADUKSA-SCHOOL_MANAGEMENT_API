
import Joi from "joi";

export const RegisterSchema = Joi.object({
  name: Joi.string().trim().required(),

  email: Joi.string().email().trim().required(),

  phone: Joi.string().trim().required(),

  logo: Joi.string().required(),

  schoolType: Joi.string()
    .valid(
      "BASIC",
      "SECONDARY",
      "TERTIARY",
      "INTERNATIONAL",
      "VOCATIONAL",
      "TECHNICAL",
      "OTHER"
    )
    .required(),

  country: Joi.string().trim().required(),

  region: Joi.string().trim().required(),

  city: Joi.string().trim().required(),

  address: Joi.string().trim().required(),
});
7