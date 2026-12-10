import type { Note } from "../../types/note";
import { authorizedRequest, type GetToken, type NoteInput } from "./noteApi";

export async function createNote(getToken: GetToken, input: NoteInput): Promise<Note> {
  const response = await authorizedRequest(getToken, "/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) throw new Error("Could not create note");
  return response.json() as Promise<Note>;
}
