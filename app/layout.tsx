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
  title: "Sidney Chiang — Portfolio",
  description:
    "Personal portfolio of Sidney Chiang, a CS student exploring full-stack development and AI applications.",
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
      <body className="relative min-h-full flex flex-col bg-linear-to-br from-pink-50 via-white to-sky-50 text-gray-900">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-120 overflow-hidden"
        >
          <div className="absolute -top-32 -left-24 h-72 w-72 rounded-full bg-pink-200/50 blur-3xl" />
          <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />
        </div>
        <header className="border-b border-pink-100/70 bg-white/60 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="bg-linear-to-r from-pink-500 to-sky-500 bg-clip-text font-semibold tracking-tight text-transparent"
            >
              Portfolio
            </Link>
            <ul className="flex items-center gap-6 text-sm font-medium">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 transition-colors hover:text-pink-600"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 transition-colors hover:text-sky-600"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-gray-600 transition-colors hover:text-pink-600"
                >
                  Projects
                </Link>
              </li>
            </ul>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-sky-100/70 bg-white/60 backdrop-blur">
          <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
