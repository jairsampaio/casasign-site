interface ModalConfirmProps {
  isOpen: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ModalConfirm({ isOpen, message, onConfirm, onCancel }: ModalConfirmProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity">
      <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4 shadow-2xl transform transition-all animate-fade-in-up">
        <div className="flex flex-col items-center text-center">
          
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          
          <h3 className="text-xl font-medium text-gray-900 mb-2">Excluir Foto?</h3>
          <p className="text-gray-600 mb-8 font-light text-sm">{message}</p>
          
          <div className="flex gap-3 w-full">
            <button 
              onClick={onCancel}
              className="flex-1 py-2.5 px-4 rounded-md text-gray-600 bg-gray-100 hover:bg-gray-200 font-medium transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 py-2.5 px-4 rounded-md text-white bg-red-600 hover:bg-red-700 font-medium transition-colors shadow-sm"
            >
              Excluir
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}