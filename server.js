// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import verifyRoutes from "./routes/verify.routes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/certificate", verifyRoutes);

const PORT = process.env.PORT || 5000;
const HOST = "127.0.0.1"; // localhost

// app.listen(PORT, HOST, () => {
//   console.log(`🚀 Verify Service running at: http://${HOST}:${PORT}`);
// });

app.listen(PORT, HOST, () => {
  console.log(`🚀 Verify Service running at: http://${HOST}:${PORT}`);
  console.log(`🌐 Local URL: http://localhost:${PORT}`);
});