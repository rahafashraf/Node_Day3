import { creatUser } from "../models/userModel.js";

export const register = async (req, res) => {
  try {
    const userId = await creatUser(req.body);
    res.status(201).json({ message: "User created successfully", data: userId });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}