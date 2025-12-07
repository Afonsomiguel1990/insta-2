import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Branda",
  description:
    "Branda é o CMO virtual para criadores e pequenos negócios. Estratégia, geração e calendário de posts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className={`${jakarta.variable} antialiased bg-background-dark`}>
        {children}
      </body>
    </html>
  );
}
