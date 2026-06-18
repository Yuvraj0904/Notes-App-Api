import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import noteRouter from "./routes/noteRoutes.js";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/api/notes",noteRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
