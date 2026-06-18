import Note from "../models/Note.js";
export const createNote = async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.json({ success: false, message: "missing details" });
  }
  try {
    const note = new Note({ title, content });
    await note.save();
    return res.json({ success: true });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find();

    res.json({
      success: true,
      notes: notes,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
 export const getNotesById=async(req,res)=>{
  try {
      const { id } = req.params;
      const note = await Note.findById(id);
      if (!note) {
        return res.json({ success: false, message: "note does not exist.." });
      }
      res.json({
        success: true,
        notes: note,
      });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }

}
export const updateNotes=async(req,res)=>{

    try {
        const { id } = req.params;
        const note = await Note.findById(id);
        if (!note) {
          return res.json({ success: false, message: "note does not exist.." });
        }
        const { title, content } = req.body;
        if (!title || !content) {
          return res.json({ success: false, message: "missing details" });
        }

        note.title=title;
        note.content=content;
        await note.save();
    return res.json({ success: true });
    } catch (error) {
       return res.json({ success: false, message:error.message });
    }
}
export const deleteNotes=async(req,res)=>{
  try {
        const { id } = req.params;
        const note = await Note.findById(id);
        if (!note) {
          return res.json({ success: false, message: "note does not exist.." });
        }
    await note.deleteOne();
    return res.json({ success: true });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
}