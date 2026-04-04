import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().required().min(3).max(20).messages({
    "string.base": "Name must be a string",
    "string.min": "Name must be at least 3 characters",
    "string.max": "Name must be at most 20 characters",
    "any.required": "Name is required"
  }),

  email: Joi.string().required().email().messages({
    "string.base": "Email must be a string",
    "string.email": "Email must be a valid email",
    "any.required": "Email is required"
  }),

  password: Joi.string().required().min(6).max(20)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .messages({
      "string.base": "Password must be a string",
      "string.min": "Password must be at least 6 characters",
      "string.max": "Password must be at most 20 characters",
      "string.pattern.base": "Password must contain at least one uppercase letter, one lowercase letter, and one number",
      "any.required": "Password is required"
    }),

  phone: Joi.string().required().pattern(/^01[0125][0-9]{8}$/).messages({
    "string.base": "Phone must be a string",
    "string.pattern.base": "Phone must be a valid Egyptian phone number",
    "any.required": "Phone is required"
  })
});

export const loginSchema = Joi.object({
  email: Joi.string().email().messages({
    "string.base": "Entre correct email",
    "string.email": "Email must be a valid email",
  }),

  phone: Joi.string().pattern(/^01[0125][0-9]{8}$/).messages({
    "string.base": "Phone must be a string",
    "string.pattern.base": "Phone must be a valid Egyptian phone number",
  }),

  password: Joi.string().required().messages({
    "string.base": "Entre correct password",
    "any.required": "Password is required"
  })
}).or("email", "phone");