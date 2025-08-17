import { Geist, Geist_Mono } from "next/font/google";

import { getDocuments } from "@/lib/doc";

import Header from "@/components/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Docucraft - A Sofware Documentations",
  description: "A Sofware Documentations",
};

export default function RootLayout({ children }) {
  // Call the function to get documents
  const allDcouments = getDocuments();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Header Import */}
        <Header docs={allDcouments} />
        <div className="relative px-4 pt-14 sm:px-6 lg:px-8">
          <main className="flex-auto py-12">{children}</main>
        </div>
      </body>
    </html>
  );
}
