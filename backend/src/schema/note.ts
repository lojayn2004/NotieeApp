import {z} from 'zod';


export const noteScehma = z.object({

    title: z.string().min(5, {error: "Title Min Length is 5"}),
    content: z.string().min(10, {error: "Content Min length is 10"}),
    pinned: z.boolean().optional()

});


export type NoteInput = z.infer<typeof noteScehma>;

export type Note = NoteInput & {
    noteId: string, 
    userId: string,
    createdAt: string,
    updatedAt: string,

}
