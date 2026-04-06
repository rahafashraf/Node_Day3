import db from '../config/firebase.js';

export const restrictToAdmin = async (req, res, next) => {
    try {
        const userId = req.headers['user-id'];
        const userDoc = await db.collection('users').doc(userId).get();
        console.log(userDoc.data());
        if (!userDoc.exists || userDoc.data().role !== 'admin') {
            return res.status(403).json({ message: "Forbidden: You are not an Admin!" });
        }
        next();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};