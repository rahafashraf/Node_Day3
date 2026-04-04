import express from "express";
import userRoutes from "./routes/userRoutes.js";
import "dotenv/config"

const app = express();
app.use(express.json());

//routes
app.use(userRoutes);

app.listen(3000, () => {
    console.log("server is running on port 3000");
});