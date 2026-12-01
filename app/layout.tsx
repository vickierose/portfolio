import type { Metadata } from "next";
import { Geist, Geist_Mono, Inria_Serif, Caveat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Contact from "@/components/layout/contact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inriaSerif = Inria_Serif({
  variable: "--font-inria-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Viktoriia Chernyshuk — Frontend & Design",
  description:
    "Frontend engineering, UI and interaction design, and creative development. Turning complex product ideas into clear, expressive interfaces.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inriaSerif.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-4 sm:px-8 lg:px-16">
          <a
            className="absolute -top-25 focus:top-3 focus:z-10 focus:bg-accent focus:p-3 focus:text-background"
            href="#main"
          >
            Skip to content
          </a>
          <Header />
          <main className="flex-1" id="main">
            {children}
          </main>
          <Contact />
          <Footer />
        </div>
      </body>
    </html>
  );
}

