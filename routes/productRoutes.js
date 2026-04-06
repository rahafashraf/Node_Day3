import express from 'express';
import {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProductsByName,
    filterProducts
} from '../controller/productController.js';
import { checkProductNameUnique } from '../middleware/checkNameUnique.js';


const productRoutes = express.Router();

productRoutes.post('/add',checkProductNameUnique, addProduct);
productRoutes.get('/',  getProducts);
productRoutes.get('/search', searchProductsByName); 
productRoutes.get('/filter',  filterProducts);        
productRoutes.get('/:id',  getProductById);
productRoutes.put('/:id',checkProductNameUnique, updateProduct);
productRoutes.delete('/:id',  deleteProduct);

export default productRoutes;