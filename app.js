import "dotenv/config"
import express from "express";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import categoryRoutes from './routes/categoryRoutes.js';
//import productRoutes from './routes/productRoutes.js';

const app = express();
app.use(express.json());

//routes
app.use(userRoutes);
app.use('/', adminRoutes);
//app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);


app.listen(3000, () => {
    console.log("server is running on port 3000");
});