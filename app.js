import "dotenv/config"
import express from "express";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());

//routes
app.use(userRoutes);

app.listen(3000, () => {
    console.log("server is running on port 3000");
});