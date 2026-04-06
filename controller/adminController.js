import db from '../config/firebase.js';

export const getAllUsers = async (req, res) => {
    const snapshot = await db.collection('users').get();
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(users);
};

export const restrictUser = async (req, res) => {
    const { id } = req.params;
    await db.collection('users').doc(id).update({ isActive: false });
    res.status(200).json({ message: "User restricted (Soft Deleted) successfully" });
};



export const deleteProduct = async (req, res) => {
    const { productId } = req.params;
    await db.collection('products').doc(productId).delete();
    res.status(200).json({ message: "Product removed by Admin" });
};