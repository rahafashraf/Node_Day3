import express from 'express';
const adminRoutes = express.Router();
import { getAllUsers, restrictUser, getAllProducts } from '../controller/adminController.js';
import { restrictToAdmin } from '../middleware/authRole.js';
import { validateUserId, validateProductId } from '../validation/adminValidation.js';
import { addProduct, getAllProducts, updateProduct, deleteProduct } from '../controller/productController.js';


adminRoutes.use(restrictToAdmin);

adminRoutes.get('/users', getAllUsers);
adminRoutes.patch('/users/restrict/:id', validateUserId, restrictUser);

adminRoutes.post('/products/add', addProduct);
adminRoutes.get('/products', getAllProducts);
adminRoutes.patch('/products/:productId', updateProduct);
adminRoutes.delete('/products/:productId', validateProductId, deleteProduct);

export default adminRoutes;