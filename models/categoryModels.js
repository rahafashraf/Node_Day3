import db from "../config/firebase.js";

const categoryCollection = db.collection("categories");


export const addCategoryModel = async (name, type) => {
  const docRef = await categoryCollection.add({ 
    name: name.trim() ,
    type: type.trim()
  });
  return docRef;
};


export const getAllCategoriesModel = async () => {
  const snapshot = await categoryCollection.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};


export const getCategoryByIdModel = async (id) => {
  const doc = await categoryCollection.doc(id).get();
  return doc;
};


export const updateCategoryModel = async (id, name) => {
  const docRef = categoryCollection.doc(id);
  await docRef.update({ name: name.trim() });
  return docRef;
};

export const deleteCategoryModel = async (id) => {
  const docRef = categoryCollection.doc(id);
  await docRef.delete();
};


export const getProductsByCategoryModel = async (categoryId) => {
  const productsSnapshot = await db
    .collection('products')
    .where('categoryId', '==', categoryId)
    .get();
    
  return productsSnapshot.docs.map(pdoc => ({ id: pdoc.id, ...pdoc.data() }));
};