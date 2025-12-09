import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rogues | Creative Digital Agency",
  description: "Where creativity breaks the rules. Bold ideas. Flawless execution. Zero compromises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} font-sans antialiased bg-black text-white selection:bg-purple-500 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
