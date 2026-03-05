import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "2KO Business Consulting | Darren | Operational Excellence",
    template: "%s | 2KO Business Consulting",
  },
  description:
    "2KO Business Consulting helps organisations achieve operational excellence through Lean Six Sigma training, process improvement, and purpose-driven leadership development.",
  keywords: [
    "Lean Six Sigma",
    "Business Process Improvement",
    "Operational Excellence",
    "Leadership Development",
    "Business Consulting",
    "2KO",
  ],
  openGraph: {
    siteName: "2KO Business Consulting",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-inter antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
