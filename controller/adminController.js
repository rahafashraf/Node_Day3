import * as userModel from "../models/userModel.js";
import * as productModel from "../models/productModel.js";

//user management
export const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.allUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

export const restrictUser = async (req, res) => {
    try {
        const { id } = req.params;
        await userModel.updateUserStatus(id, false);
        res.status(200).json({ message: "User restricted (Soft Deleted) successfully" });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

export const getAllProducts = async (req, res) => {
    try {
        const products = await productModel.allProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};



