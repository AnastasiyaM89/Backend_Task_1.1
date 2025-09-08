const yargs = require("yargs/yargs")(process.argv.slice(2));
const { hideBin } = require("yargs/helpers");
const { addNote, listNotes, removeNote } = require("./notes");

yargs
  .command({
    command: "add",
    describe: "Add new note to list",
    handler: (argv) => {
      const noteContent = argv._.slice(1).join(" ");
      addNote(noteContent);
    },
  })
  .command({
    command: "list",
    describe: "Print all notes",
    handler: () => {
      listNotes();
    },
  })
  .command({
    command: "remove <id>",
    describe: "Remove note by id",
    builder: {
      id: {
        type: "string",
        describe: "The ID of the note to remove",
        demandOption: true,
      },
    },
    handler: (argv) => {
      const success = removeNote(argv.id);
      if (success) {
        console.log(`Заметка с ID ${argv.id} успешно удалена`);
      } else {
        console.log(`Заметка с ID ${argv.id} не найдена`);
      }
    },
  })
  .demandCommand(1, "Вам нужно ввести хотя бы одну команду")
  .help()
  .parse();
