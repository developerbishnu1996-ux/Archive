import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Balabhadra Behera | Full Stack Developer",
  description: "Futuristic 3D Developer Portfolio of Balabhadra Behera, a MERN stack specialist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} dark antialiased scroll-smooth`}
    >
      <body className="bg-background text-foreground min-h-screen overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  );
}
