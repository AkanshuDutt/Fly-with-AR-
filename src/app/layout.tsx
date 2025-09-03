import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar"
import Footer from "@/components/footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fly with AR² - Best Travel & Tour Packages | Visa & Holiday Deals",
  description:
    "Book premium tour packages with Fly with AR². Affordable flights, visa assistance, honeymoon packages, family holidays, adventure tours, and customized travel services worldwide.",
  keywords: [
    "Travel Packages",
    "Holiday Packages",
    "International Tours",
    "Visa Services",
    "E-Visa Assistance",
    "Honeymoon Packages",
    "Adventure Tours",
    "Family Travel Deals",
    "Luxury Travel Packages",
    "Budget Tours",
    "Group Travel",
    "Customized Travel Plans",
    "Flight Booking Services",
    "Travel Agency India",
    "Online Travel Booking",
    "Worldwide Tours",
    "Corporate Travel Solutions",
    "Tour & Travel Company",
    "Best Travel Deals",
    "Fly with AR²",
  ],
  openGraph: {
    title: "Fly with AR² - Premium Travel & Visa Services",
    description:
      "Fly with AR² offers best tour packages, visa assistance, and affordable travel deals. Explore holidays, flights, and tours worldwide.",
    url: "https://yourdomain.com", // apni domain dalna
    siteName: "Fly with AR²",
    images: [
      {
        url: "/og-image.jpg", // apna OG image public folder me daalna
        width: 1200,
        height: 630,
        alt: "Fly with AR² Travel & Visa Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fly with AR² - Premium Travel & Visa Services",
    description:
      "Book worldwide tours, flights, and visa assistance with Fly with AR². Premium packages at affordable prices.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
    
        {children}
        <Footer/>
      </body>
    </html>
  );
}
