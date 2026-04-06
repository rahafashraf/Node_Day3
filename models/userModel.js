import db from "../config/firebase.js";
import bcrypt from "bcrypt";

const userCollection = db.collection("users");

export const creatUser = async (data) => {
  const hashedPassword = bcrypt.hashSync(data.password, 10);

  const doc = await userCollection.add({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    phone: data.phone,
    role: "user",
    isConfirmed: "false",
    isActive: "true",
    createdAt: new Date().toISOString().split("T")[0],
    updatedAt: new Date().toISOString().split("T")[0]
  });

  return doc.id;
}

export const confirmUser = async (email) => {
  const snapshot = await userCollection.where("email", "==", email).get();
  await userCollection.doc(snapshot.docs[0].id).update({ isConfirmed: true });
}