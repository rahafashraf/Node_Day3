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


//admin functions

export const allUsers = async () => {
  const snapshot = await userCollection.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};


export const updateUserStatus = async (userId, status) => {
  await userCollection.doc(userId).update({
    isActive: status,
    updatedAt: new Date().toISOString().split("T")[0]
  });
};


export const removeProductById = async (productId) => {
  await db.collection('products').doc(productId).delete();
};