import db from '../config/firebase.js';

export const checkCategoryNameUnique = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name) return res.status(400).json({ error: 'Category name is required' });

    const snapshot = await db.collection('categories')
      .where('name', '==', name.trim())
      .get();

    if (!snapshot.empty) {
      if (req.params.id) {
        const sameId = snapshot.docs.some(d => d.id === req.params.id);
        if (!sameId) {
          return res.status(409).json({ error: 'Category name already exists' });
        }
      } else {
        return res.status(409).json({ error: 'Category already exists' });
      }
    }

    next();

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to validate category name' });
  }
};

export const checkProductNameUnique = async (req, res, next) => {
  try {
    const { name, categoryId } = req.body;
    const productId = req.params.id; 

    if (!name || !categoryId) {
      return res.status(400).json({ error: 'Name and categoryId are required' });
    }

    const normalizedName = name.trim().toLowerCase();

    const snapshot = await db.collection('products')
      .where('categoryId', '==', categoryId)
      .where('nameLower', '==', normalizedName)
      .get();

    if (!snapshot.empty) {
    
      const isDuplicate = snapshot.docs.some(doc => doc.id !== productId);
      
      if (isDuplicate) {
        return res.status(409).json({ 
          error: 'Product name already exists in this category'
        });
      }
    }

    next();
  } catch (error) {
    console.error("Validation Error:", error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};