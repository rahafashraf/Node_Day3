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

export const checkEmailLogin = async (req, res, next) => {
  try {
    const email = req.body.email;
    const phone = req.body.phone;
    const field = email ? "email" : "phone";
    const value = email || phone;

    const snapshot = await userCollection.where(field, "==", value).get();
    if (snapshot.empty) {
      res.status(404).json({ message: "Account doesn't exist" });
    } else {
      req.founduser = {
        id: snapshot.docs[0].id,
        ...snapshot.docs[0].data()
      };
      next();
    }
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}