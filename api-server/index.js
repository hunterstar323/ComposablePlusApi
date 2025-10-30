import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Base de datos temporal
let users = [];

// POST → agregar usuario
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);

  console.log("✅ New user added:", newUser);
  res.status(201).json({ message: "User added successfully", user: newUser });
});

// GET → listar usuarios
app.get("/users", (req, res) => {
  res.json(users);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});