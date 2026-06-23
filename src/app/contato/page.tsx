export default function Contato() {
  // Você pode substituir por um número real depois
  const whatsappNumber = "5511999999999"; 
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de solicitar um orçamento com a Casasign.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-800 font-sans">
      <header className="max-w-4xl mx-auto pt-24 pb-12 px-8 text-center">
        <h1 className="text-3xl md:text-4xl font-light tracking-tight text-neutral-900 mb-6">
          Inicie seu Projeto
        </h1>
        <p className="text-neutral-500 leading-relaxed font-light max-w-2xl mx-auto text-lg">
          Transformamos o conceito da sua marca em realidade física. Entre em contato com a nossa equipe para desenvolvermos uma solução de comunicação visual sob medida.
        </p>
      </header>

      <section className="max-w-2xl mx-auto px-8 pb-24">
        <div className="bg-white p-12 rounded-sm shadow-sm border border-neutral-100 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mb-6 text-neutral-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          
          <h2 className="text-xl font-medium text-neutral-900 mb-2">Fale Conosco</h2>
          <p className="text-neutral-500 font-light mb-8">
            Atendemos de segunda a sexta, das 08h às 18h.
          </p>

          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-neutral-900 text-white px-8 py-4 rounded-sm hover:bg-neutral-800 transition-colors font-medium tracking-wide"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Solicitar Orçamento
          </a>
        </div>
      </section>
    </main>
  );
}