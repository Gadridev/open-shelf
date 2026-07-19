import { z } from "zod";

export const bookSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  author: z.string().trim().min(1, "Author is required"),
  isbn: z.string().trim().min(1, "ISBN is required"),
  category: z.string().trim().min(1, "Category is required"),
  publicationYear: z
    .number()
    .int("Publication year must be a whole number")
    .min(1000, "Publication year is invalid")
    .max(new Date().getFullYear(), "Publication year cannot be in the future"),
  description: z.string().trim().optional().default(""),
  available: z.boolean().optional().default(true),
});

export const updateBookSchema = bookSchema.partial();

export type BookInput = z.infer<typeof bookSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;