import express from 'express';
const adminRoutes = express.Router();
import { getAllUsers, restrictUser, deleteProduct } from '../controller/adminController.js';
import { restrictToAdmin } from '../middleware/authRole.js';
import { validateUserId, validateProductId } from '../validation/adminValidation.js';

adminRoutes.use(restrictToAdmin);
adminRoutes.get('/users', getAllUsers);
//adminRoutes.patch('/users/approve/:id', validateUserId);
adminRoutes.patch('/users/restrict/:id', validateUserId, restrictUser);
adminRoutes.delete('/products/:productId', validateProductId, deleteProduct);

export default adminRoutes;