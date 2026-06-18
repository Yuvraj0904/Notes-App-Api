import express from "express";
import {
  createNote,
  getNotes,
  getNotesById,
  updateNotes,
  deleteNotes,
} from "../controllers/noteController.js";
const noteRouter = express.Router();
noteRouter.get("/", getNotes);
noteRouter.get("/:id", getNotesById);

noteRouter.post("/", createNote);
noteRouter.put("/:id", updateNotes);
noteRouter.delete("/:id", deleteNotes);
export default noteRouter;