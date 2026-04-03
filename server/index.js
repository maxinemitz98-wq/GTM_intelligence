import "dotenv/config";
import express from "express";
import cors from "cors";
import briefRouter from "./routes/brief.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use("/api", briefRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
