import userSchema from "../validation/userValidation.js";

export const userValidation = async (req, res, next) => {
  try {
    const value = await userSchema.validateAsync(req.body);
    req.body = value;
    next();
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}