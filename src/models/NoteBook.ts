import { Note } from "./Note";
import type { User } from "./User";

export class NoteBook {
  private static nextId = 1;

  public readonly Id: number;
  private readonly notes: Note[] = [];

  constructor() {
    this.Id = NoteBook.nextId++;
  }

  public addNote(title: string, content: string, author: User): Note {
    const note = new Note(title, content, author);
    this.notes.push(note);
    return note;
  }

  public removeNote(noteId: number): boolean {
    const index = this.notes.findIndex((note) => note.Id === noteId);
    if (index === -1) {
      return false;
    }

    this.notes.splice(index, 1);
    return true;
  }

  public getAllNotes(): Note[] {
    return [...this.notes];
  }
}
