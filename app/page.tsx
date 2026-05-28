import Link from "next/link";

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-8 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">📚 Book Tracker</h1>
      <p className="text-lg text-gray-700 mb-8">
        Keep track of the books you&apos;ve read, are reading, and want to
        read.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          href="/books"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
        >
          View My Books
        </Link>
        <Link
          href="/books/new"
          className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-2 rounded"
        >
          Add a Book
        </Link>
      </div>
    </main>
  );
}
