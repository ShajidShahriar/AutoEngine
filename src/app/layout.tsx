import type { Metadata } from "next";
import { AppProvider } from "@/components/providers/AppProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoEngine — Digital Automobile Showroom & Configurator",
  description: "Acquire pristine electric and performance vehicles through our secure digital showroom. Browse, configure, reserve, and sell with AutoEngine.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans">
        <AppProvider>
          <Header />
          <main className="min-h-[80vh] w-full overflow-x-hidden">
            {children}
          </main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
