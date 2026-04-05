import express from "express";
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';

const app = express();
app.use(express.json());

//routes

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);


app.listen(3000, () => {
    console.log("server is running on port 3000");
});