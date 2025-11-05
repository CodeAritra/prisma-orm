import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
app.use(express.json())

const prisma = new PrismaClient();

// CREATE User
app.post("/", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await prisma.user.create({
      data: { name, email, password },
    });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ All Users
app.get("/", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// READ Single User by ID
app.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE User
app.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;
  try {
    const user = await prisma.user.update({
      where: { id },
      data: { name, email, age },
    });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE User
app.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.delete({
      where: { id },
    });
    res.json({ message: "User deleted", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`app is running at http://localhost:${PORT}`);
});

/*
import dotenv from "dotenv";
dotenv.config();

import { PrismaClient } from "@prisma/client";

console.log("db =", process.env.DATABASE_URL);

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.create({
    data: { name: "Aritra", email: "aritra@example.com", password: "1234" },
  });
  console.log("User created:", user);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
*/
