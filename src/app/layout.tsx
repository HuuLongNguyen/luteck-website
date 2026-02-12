import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as requested
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luteck | High-Performance Microsoft Solutions",
  description: "Expert software development and strategic consulting specializing in .NET, Azure, and Microsoft Cloud ecosystems. We turn your complex challenges into scalable digital assets.",
  keywords: ["Software Development", "Consulting", ".NET", "Azure", "Microsoft Cloud", "Enterprise Software", "Digital Transformation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-slate-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
