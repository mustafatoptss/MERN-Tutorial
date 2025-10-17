import express from "express";
import { fileURLToPath } from "url";
import path from "path";
import authRoutes from './routes/authRoutes.js'; 
import todoRoutes from './routes/todoRoutes.js'; // ✅ doğru
import authMiddleware from "./middleware/authMiddleware.js";
// ✅ doğru

const app = express();
const PORT = process.env.PORT || 5003;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// routes
app.use('/auth', authRoutes);
app.use('/todos',authMiddleware, todoRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});