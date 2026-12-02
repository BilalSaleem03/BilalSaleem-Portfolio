import { Familjen_Grotesk, Manrope, Farsan, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const familjenGrotesk = Familjen_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const farsan = Farsan({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Muhammad Bilal Saleem | Full Stack & AI Engineer",
  description:
    "Portfolio of Muhammad Bilal Saleem — Full Stack & AI Engineer specializing in Next.js, Nest.js, PostgreSQL, MERN stack, and LangGraph/RAG AI automation.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${familjenGrotesk.variable} ${manrope.variable} ${farsan.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#F5F2EA] text-[#000000] antialiased selection:bg-[#004743] selection:text-[#F0EDE4]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
