import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Management App",
  description: "Mini student management app built with Next.js and TypeScript",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
