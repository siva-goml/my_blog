import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Blog",
  description: "My personal Next.js blog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-gray-200/50">
          <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="text-xl font-semibold tracking-tight"
            >
              My Blog
            </Link>

            <div className="flex gap-6">
              <Link
                href="/"
                className="opacity-70 hover:opacity-100 transition"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="opacity-70 hover:opacity-100 transition"
              >
                About
              </Link>
            </div>
          </nav>
        </header>

        {children}

        <footer className="border-t border-gray-200/50 mt-16">
          <div className="max-w-5xl mx-auto px-6 py-6 text-center text-sm opacity-50">
            © 2026 My Blog. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}