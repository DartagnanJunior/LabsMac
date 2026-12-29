import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LabSMaC | Síntese e caracterização de materiais cerâmicos • UFCG",
  description: "Conheça o laboratório da Universidade Federal de Campina Grande, consulte os ensaios de caracterização de materiais e solicite uma análise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
