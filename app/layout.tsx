import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; 
import CarAnimation from "./components/CarAnimation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HIRU - Car Rental",
  description: "Find, book, or rent a car quickly and easily with HIRU. Discover the best car rental deals from verified dealers and book your perfect ride in just a few clicks.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative">
        <Navbar/>
        {children}
         <CarAnimation />
        <Footer/>
        </body>
    </html>
  );
}
