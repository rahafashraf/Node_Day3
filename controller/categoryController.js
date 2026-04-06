import db from '../config/firebase.js';

export const addCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const docRef = await db.collection('categories').add({ name: name.trim() });

    res.status(201).json({ id: docRef.id, name: name.trim() });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add category' });
  }
};

export const getCategories = async (req, res) => {
  try {
    const snapshot = await db.collection('categories').get();
    const categories = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};


export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await db.collection('categories').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch category' });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const docRef = db.collection('categories').doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ error: 'Category not found' });
    }

    await docRef.update({ name: name.trim() });
    res.json({ message: "Category updated successfully", id, name: name.trim() });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update category' });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const docRef = db.collection("categories").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ message: "Category not found" });
    }

    await docRef.delete();
    res.json({ message: "Category deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const getCategoriesWithProducts = async (req, res) => {
  try {
    const categoriesSnapshot = await db.collection('categories').get();
    const categories = [];

    for (const doc of categoriesSnapshot.docs) {
      const category = { id: doc.id, ...doc.data() };

      const productsSnapshot = await db
        .collection('products')
        .where('categoryId', '==', doc.id)
        .get();

      const products = productsSnapshot.docs.map(pdoc => ({ id: pdoc.id, ...pdoc.data() }));
      categories.push({ ...category, products });
    }

    res.json(categories);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch categories with products' });
  }
};