import express from "express"
import { confirmEmail, login, register } from "../controller/userController.js";
import { checkEmailLogin, checkEmailRegister } from "../middleware/checkEmail.js";
import { loginValidation, registerValidation } from "../middleware/validation.js";

const userRoutes = express.Router();
userRoutes.post("/register", registerValidation, checkEmailRegister, register);
userRoutes.post("/login", loginValidation, checkEmailLogin, login);
userRoutes.get("/confirm-email/:token", confirmEmail);



export default userRoutes;