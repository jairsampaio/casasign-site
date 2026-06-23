import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Casasign | Comunicação Visual",
  description: "Projetos exclusivos de comunicação visual e design corporativo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-neutral-50 text-neutral-800 antialiased flex flex-col justify-between">
        
        {/* Cabeçalho Fixo Minimalista */}
        <header className="border-b border-neutral-200/50 bg-white/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
            <Link href="/" className="text-xl font-light tracking-widest text-neutral-900 uppercase hover:opacity-80 transition">
              Casasign
            </Link>
            
            <nav className="flex items-center gap-8 text-sm tracking-wide text-neutral-500 font-light">
              <Link href="/" className="hover:text-neutral-900 transition-colors">Home</Link>
              <Link href="/empresa" className="hover:text-neutral-900 transition-colors">Empresa</Link>
              <Link href="/servicos" className="hover:text-neutral-900 transition-colors">Serviços</Link>
              <Link href="/contato" className="hover:text-neutral-900 transition-colors">Contato</Link>
            </nav>
          </div>
        </header>

        {/* Conteúdo Dinâmico das Páginas */}
        <div className="flex-grow">
          {children}
        </div>

        {/* Rodapé institucional */}
        <footer className="border-t border-neutral-200 bg-white py-12 px-8 text-xs tracking-wider text-neutral-400 uppercase">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p>&copy; {new Date().getFullYear()} Casasign. Todos os direitos reservados.</p>
            <p className="font-light">Projetos sob medida</p>
          </div>
        </footer>

      </body>
    </html>
  );
}