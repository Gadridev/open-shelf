import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import Book from "../../../../models/Books";
import { bookSchema } from "../../../../schemas/bookSchema";

export async function GET() {
  try {
    await connectDB();

    const books = await Book.find().sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: books }, { status: 200 });
  } catch (error) {
    console.error("GET /api/books error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch books" },
      { status: 500 },
    );
  }
}
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = bookSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    await connectDB();

    const newBook = await Book.create(result.data);

    return NextResponse.json({ success: true, data: newBook }, { status: 201 });
  } catch (error: unknown) {
    console.error("POST /api/books error:", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "A book with this ISBN already exists",
        },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { success: false, error: "Failed to create book" },
      { status: 500 },
    );
  }
}
