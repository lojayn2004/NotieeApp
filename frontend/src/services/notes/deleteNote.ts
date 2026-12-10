import { authorizedRequest, type GetToken } from "./noteApi";

export async function deleteNote(getToken: GetToken, noteId: string): Promise<void> {
  const response = await authorizedRequest(getToken, `/notes/${noteId}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Could not delete note");
}
