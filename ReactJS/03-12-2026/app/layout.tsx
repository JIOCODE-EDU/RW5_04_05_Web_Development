import "bootstrap/dist/css/bootstrap.min.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Student Form App - Next.js",
  description: "A simple student form built with Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-light">{children}</body>
    </html>
  );
}
