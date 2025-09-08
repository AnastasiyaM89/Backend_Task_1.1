const fs = require("fs/promises");
const path = require("path");

const notesPath = path.join(__dirname, "db.json");

async function readNotes() {
  try {
    await fs.access(notesPath);
    const data = await fs.readFile(notesPath, "utf-8");
    if (data.trim() === "") {
      return [];
    }
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    return [];
  }
}

async function writeNotes(notes) {
  try {
    await fs.writeFile(notesPath, JSON.stringify(notes, null, 2), "utf-8");
  } catch (error) {}
}

async function addNote(noteContent) {
  const notes = await readNotes();
  const newNote = {
    id: Date.now().toString(),
    content: noteContent,
  };
  notes.push(newNote);
  await writeNotes(notes);
  return newNote.id;
}

async function listNotes() {
  const notes = await readNotes();
  if (notes.length === 0) {
    console.log("Заметки не найдены");
    return;
  }
  console.log("Here is the list of notes:");
  notes.forEach((note) => {
    console.log(`${note.id} ${note.content}`);
  });
}

async function removeNote(idToRemove) {
  let notes = await readNotes();
  const initialLength = notes.length;
  notes = notes.filter((note) => note.id !== idToRemove);

  if (notes.length < initialLength) {
    await writeNotes(notes);
    return true;
  } else {
    return false;
  }
}

module.exports = {
  addNote,
  listNotes,
  removeNote,
};
