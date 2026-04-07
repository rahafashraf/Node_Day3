import db from "../config/firebase.js";

const productCollection = db.collection("products");


export const addProductModel = async (productData) => {
  return await productCollection.add({
    ...productData,
    name: productData.name.trim(),
    nameLower: productData.name.trim().toLowerCase(),
    description: productData.description.trim(),
    image: productData.image.trim(),
  });
};


export const getAllProductsModel = async () => {
  const snapshot = await productCollection.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};


export const getProductByIdModel = async (id) => {
  return await productCollection.doc(id).get();
};

export const updateProductModel = async (id, updatedData) => {
  const docRef = productCollection.doc(id);
  await docRef.update(updatedData);
  return docRef;
};


export const deleteProductModel = async (id) => {
  await productCollection.doc(id).delete();
};


export const searchProductsByNameModel = async (name) => {
  const snapshot = await productCollection
    .where('name', '>=', name)
    .where('name', '<=', name + '\uf8ff')
    .get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const filterProductsModel = async (filters) => {
  let query = productCollection;

  if (filters.categoryId) {
    query = query.where('categoryId', '==', filters.categoryId);
  }
  if (filters.minPrice) {
    query = query.where('price', '>=', Number(filters.minPrice));
  }
  if (filters.maxPrice) {
    query = query.where('price', '<=', Number(filters.maxPrice));
  }

  const snapshot = await query.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};