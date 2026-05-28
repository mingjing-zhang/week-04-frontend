import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Book Tracker",
  description: "Track the books you've read, are reading, and want to read.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="border-b bg-white">
          <div className="max-w-5xl mx-auto flex items-center gap-6 px-8 py-4">
            <Link href="/" className="font-bold text-lg">
              📚 Book Tracker
            </Link>
            <Link href="/books" className="text-gray-700 hover:text-blue-600">
              My Books
            </Link>
            <Link
              href="/books/new"
              className="text-gray-700 hover:text-blue-600"
            >
              Add Book
            </Link>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
