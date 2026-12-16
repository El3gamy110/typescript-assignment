import { Admin } from "./models/Admin";
import { NoteBook } from "./models/NoteBook";
import { User } from "./models/User";
import { Storage } from "./storage/Storage";

const user = new User(1, "Mariam", "mariam@example.com", "secret", "01000000000", 25);
const admin = new Admin(2, "Omar", "omar@example.com", "admin-secret", "01100000000", 35);

console.log("--- User information ---");
user.displayInfo();

console.log("--- Admin inherits User and manages notes ---");
admin.displayInfo();
admin.manageNotes();

console.log("--- Notebooks and notes ---");
const personalNotebook = new NoteBook();
const workNotebook = new NoteBook();
user.addNoteBook(personalNotebook);
user.addNoteBook(workNotebook);

const firstNote = personalNotebook.addNote(
  "Learning TypeScript",
  "Today I learned how classes, access modifiers, and constructors work in TypeScript.",
  user
);
personalNotebook.addNote("Shopping list", "Buy milk, bread, and fresh vegetables.", user);

console.log(`User owns ${user.getNoteBooks().length} notebooks.`);
console.log(`Note author: ${firstNote.userId.name}`);
console.log(`Preview: ${firstNote.preview(40)}`);
console.log(`Notes before removal: ${personalNotebook.getAllNotes().length}`);
console.log(`Removed note: ${personalNotebook.removeNote(firstNote.Id)}`);
console.log(`Notes after removal: ${personalNotebook.getAllNotes().length}`);

console.log("--- Age validation ---");
try {
  new User(3, "Invalid", "invalid@example.com", "secret", "01200000000", 17);
} catch (error) {
  console.log(error instanceof Error ? error.message : "Unknown error");
}

console.log("--- Generic storage with different types ---");
const numberStorage = new Storage<number>();
numberStorage.addItem(10);
numberStorage.addItem(20);
console.log("Numbers:", numberStorage.getAllItems());
numberStorage.removeItem(10);
console.log("Numbers after removal:", numberStorage.getAllItems());

const stringStorage = new Storage<string>();
stringStorage.addItem("notes");
stringStorage.addItem("typescript");
console.log("Strings:", stringStorage.getAllItems());
