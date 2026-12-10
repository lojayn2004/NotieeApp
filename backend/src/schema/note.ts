import {z} from 'zod';


export const noteScehma = z.object({

    title: z.string().min(5),
    content: z.string().min(1)

});


export type NoteInput = z.infer<typeof noteScehma>;

export type Note = NoteInput & {
    noteId: string, 
    userId: string,
    createdAt: string,
    updatedAt: string,

}
