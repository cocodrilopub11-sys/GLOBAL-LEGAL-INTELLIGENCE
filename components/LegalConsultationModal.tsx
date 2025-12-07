
import React, { useState, useRef } from 'react';
import { ScaleIcon } from './ScaleIcon';
import { PaperclipIcon } from './PaperclipIcon';

interface LegalConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (file: File | null, context: string) => void;
  branchName: string;
}

export const LegalConsultationModal: React.FC<LegalConsultationModalProps> = ({ isOpen, onClose, onSubmit, branchName }) => {
  const [file, setFile] = useState<File | null>(null);
  const [context, setContext] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleSubmit = () => {
    onSubmit(file, context);
    handleClose();
  };

  const handleClose = () => {
    setFile(null);
    setContext('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-gray-800 rounded-xl shadow-2xl border border-sky-500/30 w-full max-w-lg flex flex-col overflow-hidden transform transition-all scale-100">
        {/* Header */}
        <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center gap-3">
            <div className="p-2 bg-sky-500/20 rounded-lg">
                <ScaleIcon className="w-6 h-6 text-sky-400" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">Consulta Jurídica</h2>
                <p className="text-xs text-sky-400 font-mono uppercase tracking-wider">Análisis Legal & Estrategia - {branchName}</p>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-300">
                Sube antecedentes, contratos o describe tu caso para recibir una opinión legal detallada, análisis de derechos y recomendación estratégica.
            </p>

            {/* Drop Zone */}
            <div 
                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${file ? 'border-sky-500 bg-sky-500/10' : 'border-gray-600 hover:border-sky-400 hover:bg-gray-700/50'}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
            >
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept=".pdf,.doc,.docx,.txt" 
                />
                
                {file ? (
                    <div className="flex flex-col items-center animate-in zoom-in duration-200">
                        <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <span className="font-semibold text-white max-w-[200px] truncate">{file.name}</span>
                        <span className="text-xs text-gray-400 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                        <button 
                            onClick={(e) => { e.stopPropagation(); setFile(null); }}
                            className="mt-2 text-xs text-red-400 hover:text-red-300 underline font-medium"
                        >
                            Eliminar archivo
                        </button>
                    </div>
                ) : (
                    <>
                        <PaperclipIcon className="w-10 h-10 text-gray-500 mb-2" />
                        <span className="text-sm font-medium text-gray-300">Haz clic o arrastra un archivo aquí</span>
                        <span className="text-xs text-gray-500 mt-1">Soporta PDF, Word, TXT</span>
                    </>
                )}
            </div>

            {/* Context Input */}
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Hechos y Pregunta (Opcional)</label>
                <textarea 
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="Ej: Describe el conflicto, las personas involucradas y cuál es tu objetivo legal..."
                    className="w-full h-24 p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all resize-none text-sm placeholder-gray-600"
                />
            </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-900/50 border-t border-gray-700 flex justify-end gap-3">
            <button 
                onClick={handleClose}
                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            >
                Cancelar
            </button>
            <button 
                onClick={handleSubmit}
                className="px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-500 hover:to-sky-400 rounded-lg shadow-lg hover:shadow-sky-500/20 transition-all transform hover:-translate-y-0.5"
            >
                {file ? 'Analizar Caso' : 'Realizar Consulta'}
            </button>
        </div>
      </div>
    </div>
  );
};
