import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/shell/Shell";
import { CaseProvider } from "@/store/CaseContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nyaya Saarathi — Find the Missing Pieces. Organize the Evidence.",
  description: "AI-powered legal-aid preparation assistant. Organize your evidence, identify gaps, and prepare with confidence before approaching legal-aid services.",
  keywords: ["legal aid", "evidence organizer", "nyaya saarathi", "legal preparation", "India"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <CaseProvider>
          <Shell>{children}</Shell>
        </CaseProvider>
      </body>
    </html>
  );
}
