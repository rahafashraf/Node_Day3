import { 
  addCategoryModel, 
  getAllCategoriesModel, 
  getCategoryByIdModel, 
  updateCategoryModel, 
  deleteCategoryModel,
  getProductsByCategoryModel 
} from '../models/categoryModels.js';


export const addCategory = async (req, res) => {
  try {
    const { name, type } = req.body;
    
    if (!name || !type) {
      return res.status(400).json({ error: 'Name and Type are required' });
    }
    const docRef = await addCategoryModel(name, type);

    res.status(201).json({ id: docRef.id, name: name.trim(), type: type.trim() });

  } catch (error) {
    res.status(500).json({ error: 'Failed to add category' });
  }
};


export const getCategories = async (req, res) => {
  try {
    const categories = await getAllCategoriesModel();
    res.json(categories);
  } 
  catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};


export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await getCategoryByIdModel(id);

    if (!doc.exists) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch category' });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const doc = await getCategoryByIdModel(id);
    if (!doc.exists) {
      return res.status(404).json({ error: 'Category not found' });
    }

    await updateCategoryModel(id, name);
    res.json({ message: "Category updated successfully", id, name: name.trim() });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update category' });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await getCategoryByIdModel(id);

    if (!doc.exists) {
      return res.status(404).json({ message: "Category not found" });
    }

    await deleteCategoryModel(id);
    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const getCategoriesWithProducts = async (req, res) => {
  try {
    const categories = await getAllCategoriesModel();
    
    
    const categoriesWithProducts = await Promise.all(
      categories.map(async (category) => {
        const products = await getProductsByCategoryModel(category.id);
        return { ...category, products };
      })
    );

    res.json(categoriesWithProducts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories with products' });
  }
};