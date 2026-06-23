import { supabase } from "@/lib/supabase";

export const revalidate = 0;

export default async function Home() {
  // Alterado para buscar apenas na subpasta 'home'
  const { data: files, error } = await supabase.storage
    .from('fotos-site')
    .list('site-imagens/home', {
      limit: 100,
      sortBy: { column: 'created_at', order: 'desc' },
    });

  if (error) {
    console.error("Erro ao buscar imagens da home:", error);
  }

  const images = files
    ?.filter((file) => file.name !== '.emptyFolderPlaceholder' && file.name !== '')
    .map((file) => {
      const { data: publicUrlData } = supabase.storage
        .from('fotos-site')
        .getPublicUrl(`site-imagens/home/${file.name}`); // Caminho atualizado
      
      return {
        name: file.name,
        url: publicUrlData.publicUrl,
      };
    }) || [];

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-800 font-sans">
      <header className="py-20 px-8 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-neutral-900 mb-6">
          Casasign
        </h1>
        <p className="text-neutral-500 text-lg font-light leading-relaxed">
          Comunicação visual e projetos exclusivos.
        </p>
      </header>
      
      <section className="px-8 pb-24 max-w-7xl mx-auto">
        {images.length === 0 ? (
          <p className="text-center text-neutral-400 py-20">Nenhuma foto no portfólio da home ainda.</p>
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