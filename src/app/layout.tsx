import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Instructor4you — Driving Lesson Marketplace",
  description:
    "Connecting learner drivers with approved driving instructors through one convenient mobile application.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.className} bg-white text-[#7C8595] antialiased`}>
        {children}
      </body>
    </html>
  );
}