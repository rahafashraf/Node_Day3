import { creatUser } from "../models/userModel.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
  try {
    const userId = await creatUser(req.body);
    res.status(201).json({ message: "User created successfully", data: userId });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

export const login = async (req, res) => {
  try {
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