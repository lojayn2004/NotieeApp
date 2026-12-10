import type { Note } from "../../types/note";
import { authorizedRequest, type GetToken } from "./noteApi";

export async function getNotes(getToken: GetToken): Promise<Note[]> {
  const response = await authorizedRequest(getToken, "/notes");
  if (!response.ok) throw new Error("Could not load notes");

  const data = await response.json() as { notes?: Note[] };
  return data.notes ?? [];
}
