import type { Metadata } from "next";
import "./globals.css";
import ProductLink from "@/components/ProductLink";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Bazar-Dor",
  description: "আজকের বাজারের দাম এক নজরে",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" data-theme="light" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <ProductLink />
        {children}
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
