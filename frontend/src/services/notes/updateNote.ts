import type { Note } from "../../types/note";
import { authorizedRequest, type GetToken, type NoteInput } from "./noteApi";

export async function updateNote(
  getToken: GetToken,
  noteId: string,
  input: NoteInput,
): Promise<Note> {
  const response = await authorizedRequest(getToken, `/notes/${noteId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) throw new Error("Could not update note");
  return response.json() as Promise<Note>;
}
