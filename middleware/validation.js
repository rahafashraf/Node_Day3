import { registerSchema, loginSchema } from "../validation/userValidation.js";

export const registerValidation = async (req, res, next) => {
  try {
    const value = await registerSchema.validateAsync(req.body);
    req.body = value;
    next();
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}

export const loginValidation = async (req, res, next) => {
  try {
    const value = await loginSchema.validateAsync(req.body);
    req.body = value;
    next();
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}