"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

interface Book {
  id: number;
  title: string;
  author: string;
  status: string;
  rating: number | null;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const STATUS_LABELS: Record<string, string> = {
  want_to_read: "Want to read",
  reading: "Reading",
  read: "Read",
};

export default function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function loadBook() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/books/${id}`);
      if (res.status === 404) throw new Error("Book not found");
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const data: Book = await res.json();
      setBook(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBook();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function updateStatus(newStatus: string) {
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error(`Update failed: ${res.status}`);
      const updated: Book = await res.json();
      setBook(updated);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusy(false);
    }
  }

  async function deleteBook() {
    if (!confirm("Delete this book? This cannot be undone.")) return;
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/books/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
      router.push("/books");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
      setBusy(false);
    }
  }

  if (loading) return <p className="p-8 text-gray-600">Loading…</p>;
  if (error)
    return (
      <main className="p-8 max-w-xl mx-auto">
        <p className="text-red-600 mb-4">Error: {error}</p>
        <Link href="/books" className="text-blue-600 underline">
          ← Back to list
        </Link>
      </main>
    );
  if (!book) return null;

  return (
    <main className="p-8 max-w-xl mx-auto">
      <Link href="/books" className="text-blue-600 underline">
        ← Back to list
      </Link>

      <div className="mt-4 border rounded-lg p-6">
        <h1 className="text-3xl font-bold">{book.title}</h1>
        <p className="text-lg text-gray-700 mt-1">by {book.author}</p>

        <div className="mt-4 space-y-1 text-sm">
          <p>
            Status:{" "}
            <span className="inline-block bg-gray-200 px-2 py-0.5 rounded">
              {STATUS_LABELS[book.status] ?? book.status}
            </span>
          </p>
          <p>Rating: {book.rating !== null ? `${book.rating} / 5` : "—"}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {book.status !== "reading" && (
            <button
              disabled={busy}
              onClick={() => updateStatus("reading")}
              className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
            >
              Mark as Reading
            </button>
          )}
          {book.status !== "read" && (
            <button
              disabled={busy}
              onClick={() => updateStatus("read")}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
            >
              Mark as Read
            </button>
          )}
          {book.status !== "want_to_read" && (
            <button
              disabled={busy}
              onClick={() => updateStatus("want_to_read")}
              className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
            >
              Mark as Want to Read
            </button>
          )}

          <button
            disabled={busy}
            onClick={deleteBook}
            className="ml-auto bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </main>
  );
}
