import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "ContactBook",
  description: "CRUD de contatos com favoritos e tema claro/escuro"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen">
        <Providers>
          <div className="mx-auto max-w-5xl px-5 md:px-6 lg:px-8 py-8 md:py-10">
            <div className="glass-panel mb-6 md:mb-8">
              <Header />
            </div>
            <div className="glass-panel">{children}</div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
