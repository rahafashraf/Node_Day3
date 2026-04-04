import { confirmUser, creatUser } from "../models/userModel.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { confirmationEmail } from "../services/emailServices.js";

export const register = async (req, res) => {
  try {
    await creatUser(req.body);
    const token = jwt.sign({ email: req.body.email }, process.env.JWT_SECRET, { expiresIn: "1d" });
    await confirmationEmail(req.body.email, token);
    res.status(201).json({ message: "User created successfully, please confirm your email" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

export const login = async (req, res) => {
  try {
    if (req.founduser.isConfirmed !== true) {
      return res.status(401).json({ message: "Please confirm your email first" });
    }
    const checkPassword = bcrypt.compareSync(req.body.password, req.founduser.password);
    if (checkPassword) {
      const token = jwt.sign(
        { id: req.founduser.id, email: req.founduser.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
      res.status(200).json({ message: "Logged in successfully", token: token });
    } else {
      res.status(401).json({ message: "Wrong password" });
    }
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

export const confirmEmail = async (req, res) => {
  try {
    const decoded = jwt.verify(req.params.token, process.env.JWT_SECRET);
    await confirmUser(decoded.email);
    res.status(200).json({ message: "Email confirmed successfully" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}