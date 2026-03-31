import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display-var",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-body-var",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Law Offices of Elsa Martinez, PLC | Immigration Lawyers Los Angeles",
  description:
    "Led by former INS prosecutor Elsa Martinez, our California-licensed immigration attorneys help thousands of families achieve their American dreams. Specializing in family-based immigration, deportation defense, and appeals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy text-cream">
        {children}
      </body>
    </html>
  );
}
