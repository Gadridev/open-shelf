export interface Book {
  _id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  publicationYear: number;
  description: string;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

export const CATEGORIES = [
  "Roman",
  "Science-fiction",
  "Histoire",
  "Poésie",
  "Essai",
  "Jeunesse",
  "Bande dessinée",
  "Biographie",
] as const;
