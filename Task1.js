
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const Task1 = express();
Task1.use(express.json());

let comments = [
    { id: 1, author: "Ahmed", body: "This is a comment" },
    { id: 2, author: "Mohamed", body: "This is another comment" },
    { id: 3, author: "Ali", body: "This is yet another comment" },
];

Task1.get("/home", (req, res) => {
    res.redirect("/file");
});

Task1.get("/file", (req, res) => {
    let filePath = fileURLToPath(import.meta.url);
    let dirName = path.dirname(filePath);
    res.sendFile(path.join(dirName, "index.html"));
});

Task1.get("/comments", (req, res) => {
    res.json(comments);
});

Task1.get("/comments/:id", (req, res) => {
    let id = parseInt(req.params.id);
    let comment = comments.find(c => c.id === id);
    if (comment) {
        res.json(comment);
    } else {
        res.status(404).json({ message: "Comment not found" });
    }
});

Task1.post("/comments", (req, res) => {
    let newComment = { 
        id: comments.length + 1, 
        author: req.body.author,
        body: req.body.body
    };

    comments.push(newComment);
    res.status(201).json({ message: "Comment added successfully", data: newComment });
});

Task1.put("/comments/:id", (req, res) => {
    let id = parseInt(req.params.id);
    let comment = comments.find(c => c.id === id);
    if (comment) {
        comment.author = req.body.author;
        comment.body = req.body.body;
        res.json({ message: "Comment updated successfully", data: comment });
    } else {
        res.status(404).json({ message: "Comment not found" });
    }
});

Task1.delete("/comments/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const lengthBefore = comments.length;
    comments = comments.filter(c => c.id !== id);

    if (comments.length < lengthBefore) {
        res.json({ message: "Comment deleted successfully" });
    } else {
        res.status(404).json({ message: "Comment not found" });
    }
});

Task1.listen(4000, () => {
    console.log("Server is running on port 4000");
});