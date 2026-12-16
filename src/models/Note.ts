import type { User } from "./User";

export class Note {
  private static nextId = 1;

  public readonly Id: number;
  public title: string;
  public content: string;
  public readonly userId: User;

  constructor(title: string, content: string, userId: User) {
    this.Id = Note.nextId++;
    this.title = title;
    this.content = content;
    this.userId = userId;
  }

  public preview(maxLength = 50): string {
    if (maxLength < 1) {
      throw new Error("Preview length must be at least 1.");
    }

    if (this.content.length <= maxLength) {
      return this.content;
    }

    return `${this.content.slice(0, maxLength).trimEnd()}...`;
  }
}
