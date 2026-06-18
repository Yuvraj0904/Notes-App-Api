import mongoose from "mongoose";


//defining schema for db...
const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
});

//create a model with above schema
const Note = mongoose.models.note || mongoose.model("note", noteSchema);

//export
export default Note;
