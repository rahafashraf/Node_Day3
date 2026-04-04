import express from "express"
import { register } from "../controller/userController.js";
import { checkEmailRegister } from "../middleware/checkEmail.js";
import { userValidation } from "../middleware/validation.js";

const userRoutes = express.Router();
userRoutes.post("/register", userValidation, checkEmailRegister, register);

export default userRoutes;