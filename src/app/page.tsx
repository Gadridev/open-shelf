import connectDB from "@/lib/db";

import BooksExplorer from "@/components/BooksExplorer";
import { Book as BookType } from "@/libt/types";
import Book from "../../models/Books";

export default async function Home() {
  await connectDB();

  const booksFromDb = await Book.find().sort({ createdAt: -1 }).lean();

  const books: BookType[] = booksFromDb.map((b: BookType) => ({
    _id: b._id.toString(),
    title: b.title,
    author: b.author,
    isbn: b.isbn,
    category: b.category,
    publicationYear: b.publicationYear,
    description: b.description,
    available: b.available,
    createdAt: b.createdAt,
    updatedAt: b.updatedAt,
  }));
  return <BooksExplorer initialBooks={books} />;
}