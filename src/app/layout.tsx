import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NextAuthProvider from "@/components/providers/NextAuthProvider";
import dbConnect from "@/lib/mongodb";
import Profile from "@/models/Profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Premium Developer Portfolio | Full Stack Engineer",
  description: "A premium, futuristic full-stack software developer portfolio showcasing modern UI/UX, projects, and skills.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let profile = {};
  try {
    await dbConnect();
    const profileDoc = await Profile.findOne({});
    if (profileDoc) {
      profile = JSON.parse(JSON.stringify(profileDoc));
    }
  } catch (error) {
    console.error("Failed to fetch profile in layout", error);
  }

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <NextAuthProvider>
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
            {children}
          </main>
          <Footer profile={profile} />
        </NextAuthProvider>
      </body>
    </html>
  );
}
