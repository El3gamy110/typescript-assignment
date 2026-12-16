import type { NoteBook } from "./NoteBook";

export class User {
  public readonly Id: number;
  public name: string;
  public email: string;
  private Password: string;
  protected Phone: string;
  public age: number;
  private readonly noteBooks: NoteBook[] = [];

  constructor(
    Id: number,
    name: string,
    email: string,
    Password: string,
    Phone: string,
    age: number
  ) {
    if (!Number.isInteger(age) || age < 18 || age > 60) {
      throw new Error("User age must be an integer between 18 and 60.");
    }

    this.Id = Id;
    this.name = name;
    this.email = email;
    this.Password = Password;
    this.Phone = Phone;
    this.age = age;
  }

  public displayInfo(): void {
    console.log(`ID: ${this.Id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.Phone}`);
    console.log(`Age: ${this.age}`);
  }

  public addNoteBook(noteBook: NoteBook): void {
    if (this.noteBooks.some((existing) => existing.Id === noteBook.Id)) {
      throw new Error(`Notebook with ID ${noteBook.Id} is already owned by this user.`);
    }

    this.noteBooks.push(noteBook);
  }

  public getNoteBooks(): NoteBook[] {
    return [...this.noteBooks];
  }
}
