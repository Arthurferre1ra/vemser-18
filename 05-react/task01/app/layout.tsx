import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AccessibilityMenu from "@/components/AccessibilityMenu";
import "./globals.css";

export const metadata: Metadata = {
  title: "StackLab — Guia React e Next.js",
  description: "Um guia prático sobre TypeScript, React com Vite e a arquitetura do Next.js.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col antialiased">
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <Header />
        <main id="conteudo" tabIndex={-1} className="flex-1">{children}</main>
        <Footer />
        <AccessibilityMenu />
      </body>
    </html>
  );
}
