import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Cinzel, Great_Vibes, Lora, Playfair_Display } from "next/font/google";
import "./globals.css";
import LoadingScreen from "./components/LoadingScreen";
import PageConfetti from "./components/PageConfetti";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Graduation Ceremony 2026 — Banking Academy",
  description:
    "You are cordially invited to celebrate the graduation ceremony of our beloved graduate from Banking Academy, Class of 2026.",
  icons: {
    icon: "/favi2.png",
    shortcut: "/favi2.png",
    apple: "/favi2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${cormorant.variable} ${inter.variable} ${cinzel.variable} ${greatVibes.variable} ${lora.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen bg-white antialiased">
        <LoadingScreen />
        <PageConfetti />
        {children}
      </body>
    </html>
  );
}
