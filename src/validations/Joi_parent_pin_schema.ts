import Joi from "joi";

//  Parent admission Schema

export const JoiPinSchema = Joi.object({
  parentAccessId: Joi.string().required(),
  applicationNumber: Joi.string().required(),
  parentPhone: Joi.string().required()
})