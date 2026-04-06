import express from "express";

import {
  addCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  getCategoriesWithProducts
} from '../controller/categoryController.js';
import { checkCategoryNameUnique } from '../middleware/checkNameUnique.js';



const categoryRoutes = express.Router();

categoryRoutes.get('/',  getCategories);
categoryRoutes.get('/with-products',  getCategoriesWithProducts);
categoryRoutes.get('/:id',  getCategoryById);

categoryRoutes.post('/add', checkCategoryNameUnique,  addCategory);
categoryRoutes.put('/:id', checkCategoryNameUnique, updateCategory);
categoryRoutes.delete('/:id', deleteCategory);

export default categoryRoutes;