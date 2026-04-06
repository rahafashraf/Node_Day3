import db from '../config/firebase.js';


export const addProduct = async (req, res) => {
  try {
    const { name, price, categoryId, description, image, stock } = req.body;

    if (!name || !price || !categoryId || !description || !image || stock === undefined) {
      return res.status(400).json({ 
        error: 'Name, price, categoryId, description, image, and stock are required' 
      });
    }

    const categoryDoc = await db.collection('categories').doc(categoryId).get();
    if (!categoryDoc.exists) {
      return res.status(400).json({ error: 'Category not found' });
    }

  
    await db.collection('products').add({
        name: name.trim(),
      nameLower: name.trim().toLowerCase(),
      price,
      categoryId,
      description: description.trim(),
      image: image.trim(),
      stock
    });

    res.status(201).json({ message: 'Product added successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add product' });
  }
};


export const getProducts = async (req, res) => {
  try {
    const snapshot = await db.collection('products').get();
    let products = [];
    snapshot.forEach(doc => {
      products.push({ id: doc.id, ...doc.data() });
    });
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await db.collection('products').doc(id).get();
    if (!doc.exists) return res.status(404).json({ error: 'Product not found' });
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};


export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const docRef = db.collection('products').doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ error: 'Product not found' });
    }

    await docRef.update({ name: name.trim() });
    res.json({ message: "Product updated successfully", id, name: name.trim() });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update product' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const docRef = db.collection('products').doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return res.status(404).json({ error: 'Product not found' });
    await docRef.delete();
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
};


export const searchProductsByName = async (req, res) => {
  try {
    const { name } = req.query;
    const snapshot = await db.collection('products')
      .where('name', '>=', name)
      .where('name', '<=', name + '\uf8ff')
      .get();
    let products = [];
    snapshot.forEach(doc => products.push({ id: doc.id, ...doc.data() }));
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to search products' });
  }
};


export const filterProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    let query = db.collection('products');

    if (category) {
     
      const categorySnapshot = await db.collection('categories')
        .where('name', '==', category.trim())
        .get();

      if (categorySnapshot.empty) {
        return res.status(404).json({ error: 'Category not found' });
      }

      const categoryId = categorySnapshot.docs[0].id;
      query = query.where('categoryId', '==', categoryId);
    }

    if (minPrice) query = query.where('price', '>=', Number(minPrice));
    if (maxPrice) query = query.where('price', '<=', Number(maxPrice));

    const snapshot = await query.get();
    const products = [];
    snapshot.forEach(doc => products.push({ id: doc.id, ...doc.data() }));

    res.json(products);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to filter products' });
  }
};