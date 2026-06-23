"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase"; 
import { useRouter } from "next/navigation";
import ModalAlert from "@/components/ModalAlert";
import ModalConfirm from "@/components/ModalConfirm";

const CATEGORIAS = [
  { id: "home", nome: "Página Inicial (Home)" },
  { id: "empresa", nome: "Página Empresa" },
  { id: "servicos", nome: "Página de Serviços" },
];

export default function AdminPanel() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [categoria, setCategoria] = useState<string>("home");
  const [uploading, setUploading] = useState(false);

  const [images, setImages] = useState<{name: string, url: string, path: string}[]>([]);
  const [loadingImages, setLoadingImages] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"success" | "error">("success");
  const [photoToDelete, setPhotoToDelete] = useState<string | null>(null);

  // 1. VERIFICAÇÃO DE SEGURANÇA
  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/admin/login"); // Se não tem sessão, manda pro login
      } else {
        setIsAuth(true); // Liberado
      }
    };
    checkUser();
  }, [router]);

  const fetchImages = async () => {
    setLoadingImages(true);
    const { data, error } = await supabase.storage
      .from('fotos-site')
      .list(`site-imagens/${categoria}`, { limit: 100, sortBy: { column: 'created_at', order: 'desc' } });

    if (data) {
      const validImages = data
        .filter(file => file.name !== '.emptyFolderPlaceholder' && file.name !== '')
        .map(file => {
          const path = `site-imagens/${categoria}/${file.name}`;
          const { data: publicUrlData } = supabase.storage.from('fotos-site').getPublicUrl(path);
          return { name: file.name, url: publicUrlData.publicUrl, path };
        });
      setImages(validImages);
    }
    setLoadingImages(false);
  };

  // Busca imagens apenas se estiver autenticado
  useEffect(() => {
    if (isAuth) fetchImages();
  }, [categoria, isAuth]);

  const showAlert = (message: string, type: "success" | "error") => {
    setModalMessage(message);
    setModalType(type);
    setModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const imageUrl = URL.createObjectURL(selectedFile);
      setPreview(imageUrl);
    }
  };

  const handleUpload = async () => {
    if (!file) return showAlert("Por favor, selecione uma imagem primeiro.", "error");

    try {
      setUploading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `site-imagens/${categoria}/${fileName}`;

      const { error } = await supabase.storage.from('fotos-site').upload(filePath, file);

      if (error) throw error;

      showAlert(`Imagem adicionada à galeria: ${categoria}.`, "success");
      setFile(null);
      setPreview(null);
      fetchImages(); 
      
    } catch (error: any) {
      showAlert("Erro ao enviar: " + error.message, "error");
    } finally {
      setUploading(false);
    }
  };

  const confirmDelete = async () => {
    if (!photoToDelete) return;
    try {
      const { error } = await supabase.storage.from('fotos-site').remove([photoToDelete]);
      if (error) throw error;
      
      showAlert("Foto removida com sucesso.", "success");
      fetchImages(); 
    } catch (error: any) {
      showAlert("Erro ao excluir: " + error.message, "error");
    } finally {
      setPhotoToDelete(null); 
    }
  };

  // Função de Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  // Se ainda estiver verificando a permissão, mostra tela em branco/loading
  if (!isAuth) return <div className="min-h-screen bg-neutral-50"></div>;

  return (
    <>
      <main className="p-10 max-w-5xl mx-auto font-sans">
        
        {/* Cabeçalho com botão de Sair */}
        <div className="flex items-center justify-between mb-10 border-b border-neutral-200 pb-6">
          <h1 className="text-3xl font-light tracking-tight text-neutral-900">
            Painel de Gerenciamento
          </h1>
          <button 
            onClick={handleLogout}
            className="text-sm font-medium text-neutral-500 hover:text-red-600 transition-colors"
          >
            Sair do sistema
          </button>
        </div>
        
        <div className="border border-neutral-200 p-8 rounded-sm bg-white shadow-sm flex flex-col items-center mb-16">
          <p className="text-neutral-500 mb-6 font-light">Adicionar novas fotos ao portfólio</p>
          
          <div className="mb-8 w-full max-w-xs text-left">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Selecione a galeria de destino:
            </label>
            <select 
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="w-full border border-neutral-300 rounded-sm p-2.5 bg-neutral-50 text-neutral-800 focus:outline-none focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500 transition"
            >
              {CATEGORIAS.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nome}
                </option>
              ))}
            </select>
          </div>

          <label className="bg-neutral-900 text-white px-6 py-2.5 rounded-sm hover:bg-neutral-800 transition cursor-pointer mb-4 inline-block font-medium tracking-wide">
            Buscar Arquivo
            <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
          </label>

          {preview && (
            <div className="mt-8 flex flex-col items-center w-full animate-fade-in-up">
              <div className="relative rounded-sm overflow-hidden shadow-md mb-6 max-h-64 inline-block border border-neutral-200">
                <img src={preview} alt="Preview" className="max-h-64 w-auto object-contain" />
              </div>
              <button 
                onClick={handleUpload}
                disabled={uploading}
                className="bg-blue-600 text-white px-8 py-3 rounded-sm font-medium hover:bg-blue-700 transition disabled:opacity-50 w-full max-w-xs"
              >
                {uploading ? "Enviando..." : "Confirmar Upload"}
              </button>
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4 mb-8">
            <h2 className="text-xl font-medium text-neutral-800">
              Galeria Ativa: <span className="text-neutral-500 font-light">{CATEGORIAS.find(c => c.id === categoria)?.nome}</span>
            </h2>
          </div>

          {loadingImages ? (
            <div className="flex justify-center py-20">
              <p className="text-neutral-400 animate-pulse">Carregando imagens...</p>
            </div>
          ) : images.length === 0 ? (
            <div className="text-center py-20 bg-neutral-50 rounded-sm border border-neutral-100">
              <p className="text-neutral-400 font-light">Nenhuma foto publicada nesta seção.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {images.map((img) => (
                <div key={img.name} className="group relative rounded-sm overflow-hidden bg-neutral-100 aspect-square">
                  <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                  
                  <div className="absolute inset-0 bg-neutral-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                    <button
                      onClick={() => setPhotoToDelete(img.path)}
                      className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-transform transform hover:scale-105 shadow-lg"
                      title="Excluir imagem"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <ModalAlert isOpen={modalOpen} message={modalMessage} type={modalType} onClose={() => setModalOpen(false)} />
      <ModalConfirm isOpen={!!photoToDelete} message="Esta ação não pode ser desfeita. A imagem será apagada do servidor e deixará de aparecer no site." onConfirm={confirmDelete} onCancel={() => setPhotoToDelete(null)} />
    </>
  );
}