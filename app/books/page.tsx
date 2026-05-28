"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Book {
  id: number;
  title: string;
  author: string;
  status: string;
  rating: number | null;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const res = await fetch(`${API_URL}/books`);
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data: Book[] = await res.json();
        setBooks(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    fetchBooks();
  }, []);

  if (loading) {
    return <p className="p-8 text-gray-600">Loading books…</p>;
  }

  if (error) {
    return <p className="p-8 text-red-600">Error: {error}</p>;
  }

  return (
    <main className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Books</h1>
        <Link
          href="/books/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          + Add Book
        </Link>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-gray-600 mb-4">No books yet.</p>
          <Link href="/books/new" className="text-blue-600 underline">
            Add your first book
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((book) => (
            <Link
              key={book.id}
              href={`/books/${book.id}`}
              className="block border rounded-lg p-4 hover:shadow-md transition"
            >
              <h2 className="text-lg font-semibold">{book.title}</h2>
              <p className="text-gray-700">{book.author}</p>
              <p className="mt-2 text-sm">
                Status:{" "}
                <span className="inline-block bg-gray-200 px-2 py-0.5 rounded">
                  {book.status}
                </span>
              </p>
              <p className="text-sm">
                Rating: {book.rating !== null ? `${book.rating} / 5` : "—"}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
