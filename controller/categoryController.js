import db from '../config/firebase.js';

export const addCategory = async (req, res) => {
    try {
   
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ error: 'Category name is required' });
        }

        const snapshot = await db.collection('categories')
            .where('name', '==', name)
            .get();

        if (!snapshot.empty) {
            return res.status(409).json({ error: 'Category already exists' });
        }

        const docRef = await db.collection('categories').add({ name });

        res.status(201).json({ id: docRef.id, name });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to add category' });
    }
};



export  const getCategories  =async (req, res) => {
try{
    const snapshot = await db.collection('categories').get();
var categories = [];
snapshot.forEach(doc => {
    categories.push({ id: doc.id, ...doc.data() });
});

res.json(categories);
} catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });  }



}

export const getCategoryById = async(req,res) =>{
    try{
        const {id} = req.params;
        const doc = await db.collection('categories').doc(id).get();
        if(!doc.exists){
            return res.status(404).json({ error: 'Category not found' });
        }
        res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch category' });

    }
}


export const updateCategory = async(req,res) =>{
    try{
        const {id} = req.params;
        const {name} = req.body;
        const docref = db.collection('categories').doc(id);
        const doc = await docref.get();
        if(!doc.exists){
            return res.status(404).json({ error: 'Category not found' });
        }
        await docref.update({name});
        res.json({ message: "Category updated successfully", id, name });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update category' });
    }
}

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
    res.status(500).json({ error: error.message });
  }
};