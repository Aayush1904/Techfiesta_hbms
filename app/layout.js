import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MorphicNavbar from "@/components/navbar";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "HBMS - Hospital Bed Management System",
  description: "Streamline hospital operations with intelligent bed management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MorphicNavbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
