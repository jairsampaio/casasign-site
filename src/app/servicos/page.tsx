import { supabase } from "@/lib/supabase";

export const revalidate = 0;

export default async function Servicos() {
  // Busca apenas os arquivos da subpasta 'servicos'
  const { data: files, error } = await supabase.storage
    .from('fotos-site')
    .list('site-imagens/servicos', {
      limit: 100,
      sortBy: { column: 'created_at', order: 'desc' },
    });

  if (error) {
    console.error("Erro ao buscar imagens de serviços:", error);
  }

  const images = files
    ?.filter((file) => file.name !== '.emptyFolderPlaceholder' && file.name !== '')
    .map((file) => {
      const { data: publicUrlData } = supabase.storage
        .from('fotos-site')
        .getPublicUrl(`site-imagens/servicos/${file.name}`);
      
      return {
        name: file.name,
        url: publicUrlData.publicUrl,
      };
    }) || [];

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-800 font-sans">
      <header className="max-w-4xl mx-auto py-25 px-8 text-center">
        <h1 className="text-3xl font-light tracking-tight text-neutral-900 mb-6">Nossos Serviços</h1>
        <p className="text-neutral-500 leading-relaxed font-light max-w-2xl mx-auto">
          Soluções completas em comunicação visual, fachadas, sinalização corporativa e projetos sob medida.
        </p>
      </header>

      <section className="px-8 pb-24 max-w-7xl mx-auto">
        {images.length === 0 ? (
          <p className="text-center text-neutral-400 py-20">Nenhuma foto de serviço publicada ainda.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img) => (
              <div 
                key={img.name} 
                className="group overflow-hidden rounded-sm bg-white shadow-sm hover:shadow-md transition-all"
              >
                <img 
                  src={img.url} 
                  alt={img.name} 
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}