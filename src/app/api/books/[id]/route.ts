import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import mongoose from "mongoose";
import Book from "../../../../../models/Books";
import { updateBookSchema } from "../../../../../schemas/bookSchema";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    console.log(id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid book id" },
        { status: 400 },
      );
    }

    await connectDB();

    const book = await Book.findById(id);

    if (!book) {
      return NextResponse.json(
        { success: false, error: "Book not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: book }, { status: 200 });
  } catch (error) {
    console.error("GET /api/books/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch book" },
      { status: 500 },
    );
  }
}
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid book id" },
        { status: 400 },
      );
    }
    const body = await request.json();

    const result = updateBookSchema.safeParse(body);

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

    const updatedBook = await Book.findByIdAndUpdate(id, result.data, {
      new: true, 
      runValidators: true,
    });

    if (!updatedBook) {
      return NextResponse.json(
        { success: false, error: "Book not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, data: updatedBook },
      { status: 200 },
    );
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
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid book id" },
        { status: 400 },
      );
    }

    await connectDB();

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return NextResponse.json(
        { success: false, error: "Book not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, data: deletedBook },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE /api/books/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete book" },
      { status: 500 },
    );
  }
}