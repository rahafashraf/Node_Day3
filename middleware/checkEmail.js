import db from "../config/firebase.js";

const userCollection = db.collection("users");

export const checkEmailRegister = async (req, res, next) => {
  try {
    const snapshot = await userCollection.where("email", "==", req.body.email).get();
    if (snapshot.empty) {
      next();
    } else {
      res.status(409).json({ message: "Account already exists" });
    }
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}