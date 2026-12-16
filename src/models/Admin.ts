import { User } from "./User";

export class Admin extends User {
  public manageNotes(): void {
    console.log(`${this.name} is managing notes.`);
  }
}
