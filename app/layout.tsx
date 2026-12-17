
import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "GULF OF SCIENCE | Discover. Learn. Explore.",
  description:
    "Explore science with simple explanations, NCERT notes, educational PDFs, worksheets, quizzes and video lessons from GULF OF SCIENCE.",
  keywords: [
    "GULF OF SCIENCE",
    "Class 7 Science",
    "NCERT Science Notes",
    "Science Worksheets",
    "Science Education",
  ],
  openGraph: {
    title: "GULF OF SCIENCE",
    description: "Discover. Learn. Explore.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}


