import express from "express";
import cors from "cors";
import "dotenv/config";
import { authRouter } from "./routes/authRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/auth", authRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
