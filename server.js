import express from "express";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";
import { getAllStudents, addStudent, updateStudentEmail, deleteStudent } from "./db.js";

const app = express();
const PORT = 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(cors());

app.use(express.static(path.join(__dirname, "/public")));

// APIS for each CRUD application

app.get("/api/getStudents", async (req, res) => {
    res.json(await getAllStudents());
});

app.post("/api/addStudent", async (req, res) => {
    const { fname, lname, email } = req.body;
    addStudent(fname, lname, email);
});

app.post("/api/updateEmail", async (req, res) => {
    const { id, email } = req.body;
    updateStudentEmail(id, email);
});

app.post("/api/deleteStudent", async (req, res) => {
    const { id } = req.body;
    deleteStudent(id);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));