import { 
  addProductModel, 
  getAllProductsModel, 
  getProductByIdModel, 
  updateProductModel, 
  deleteProductModel,
  searchProductsByNameModel,
  filterProductsModel 
} from '../models/productModels.js';
import { getCategoryByIdModel } from '../models/categoryModels.js'; 


export const addProduct = async (req, res) => {
  try {
    const { name, price, categoryId, description, image, stock } = req.body;

    if (!name || !price || !categoryId || !description || !image || stock === undefined) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const categoryDoc = await getCategoryByIdModel(categoryId);

    if (!categoryDoc.exists) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const categoryData = categoryDoc.data();
    const categoryType = categoryData.type;

    const productData = {
      name,
      nameLower: name.toLowerCase(),
      price,
      categoryId,
      description,
      image,
      stock,
      type: categoryType 
    };

    const docRef = await addProductModel(productData);

    return res.status(201).json({
      message: 'Product added successfully',
     

     
    });


  } catch (error) {
    return res.status(500).json({ error: 'Server error' });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await getAllProductsModel();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const doc = await getProductByIdModel(req.params.id);
    if (!doc.exists) return res.status(404).json({ error: 'Product not found' });
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await getProductByIdModel(id);
    if (!doc.exists) return res.status(404).json({ error: 'Product not found' });

    await updateProductModel(id, { name: req.body.name.trim() });
    res.json({ message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update product' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const doc = await getProductByIdModel(req.params.id);
    if (!doc.exists) return res.status(404).json({ error: 'Product not found' });

    await deleteProductModel(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
};

export const searchProductsByName = async (req, res) => {
  try {
    const products = await searchProductsByNameModel(req.query.name);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search products' });
  }
};

export const filterProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    let categoryId = null;

    if (category) {
 
        const { getAllCategoriesModel } = await import('../models/categoryModels.js');
        const categories = await getAllCategoriesModel();
        const found = categories.find(c => c.name.toLowerCase() === category.trim().toLowerCase());
        if (!found) return res.status(404).json({ error: 'Category not found' });
        categoryId = found.id;
    }

    const products = await filterProductsModel({ categoryId, minPrice, maxPrice });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to filter products' });
  }
};