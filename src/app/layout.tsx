import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Free Contract Template Generator — Download PDF",
  description:
    "Generate professional business contracts in seconds. NDA, freelance agreements, contractor agreements & more. Free PDF download, no sign-up.",
  keywords: ["contract template", "free contract template", "nda template", "freelance contract", "contractor agreement"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
