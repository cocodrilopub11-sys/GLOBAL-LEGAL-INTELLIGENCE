
import React, { useState, useRef } from 'react';
import { MergersIcon } from './MergersIcon';
import { PaperclipIcon } from './PaperclipIcon';

interface MergersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (file: File | null, context: string) => void;
  branchName: string;
  mode?: 'dd_legal' | 'risk_analysis' | 'term_sheet' | 'spa' | 'apa' | 'matrix' | 'strategy' | 'summary';
}

export const MergersModal: React.FC<MergersModalProps> = ({ isOpen, onClose, onSubmit, branchName, mode = 'dd_legal' }) => {
  const [file, setFile] = useState<File | null>(null);
  const [context, setContext] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  let headerTitle = "Due Diligence Legal";
  let headerSubtitle = `Protocolo M&A - ${branchName}`;
  let descriptionText = "Sube contratos, información financiera o legal para detectar riesgos en una operación de compraventa.";
  let placeholderText = "Ej: Analiza estos contratos laborales y de proveedores para la compra de la empresa X...";
  let buttonLabel = "Iniciar Due Diligence";

  if (mode === 'risk_analysis') {
    headerTitle = "Evaluación de Riesgos";
    headerSubtitle = `Protocolo de Riesgo - ${branchName}`;
    descriptionText = "Sube información de la transacción para clasificar los riesgos en ALTO, MEDIO o BAJO.";
    placeholderText = "Ej: Evalúa los riesgos de este litigio pendiente en la empresa target...";
    buttonLabel = "Clasificar Riesgos";
  } else if (mode === 'term_sheet') {
    headerTitle = "Redacción de Term Sheet";
    headerSubtitle = `Protocolo de Estructuración - ${branchName}`;
    descriptionText = "Describe los términos clave acordados para generar un Term Sheet preliminar sólido.";
    placeholderText = "Ej: Compra del 100% de acciones, precio $5M, pago diferido a 3 años, earn-out...";
    buttonLabel = "Generar Term Sheet";
  } else if (mode === 'spa') {
    headerTitle = "Contrato SPA (Acciones)";
    headerSubtitle = `Protocolo Transaccional - ${branchName}`;
    descriptionText = "Proporciona los detalles del Term Sheet para redactar el Share Purchase Agreement completo.";
    placeholderText = "Ej: Vendedor: Grupo A, Comprador: Fondo B, Garantías y Representaciones clave...";
    buttonLabel = "Redactar SPA";
  } else if (mode === 'apa') {
    headerTitle = "Contrato APA (Activos)";
    headerSubtitle = `Protocolo Transaccional - ${branchName}`;
    descriptionText = "Proporciona la lista de activos y pasivos a transferir para redactar el Asset Purchase Agreement.";
    placeholderText = "Ej: Transferencia de maquinaria, marca y cartera de clientes, sin asumir deudas laborales...";
    buttonLabel = "Redactar APA";
  } else if (mode === 'matrix') {
    headerTitle = "Matriz de Riesgos M&A";
    headerSubtitle = `Protocolo de Consultoría - ${branchName}`;
    descriptionText = "Genera una matriz detallada (Impacto x Probabilidad) con planes de mitigación para la operación.";
    placeholderText = "Ej: Riesgos regulatorios, financieros y operativos detectados en la fase preliminar...";
    buttonLabel = "Crear Matriz";
  } else if (mode === 'strategy') {
    headerTitle = "Estrategia de Negociación";
    headerSubtitle = `Protocolo de Negociación - ${branchName}`;
    descriptionText = "Describe la posición de las partes para diseñar una estrategia de negociación inteligente.";
    placeholderText = "Ej: Somos el comprador, tenemos ventaja de liquidez, pero el vendedor tiene otras ofertas...";
    buttonLabel = "Diseñar Estrategia";
  } else if (mode === 'summary') {
    headerTitle = "Resumen Ejecutivo M&A";
    headerSubtitle = `Protocolo de Inversión - ${branchName}`;
    descriptionText = "Sube la documentación del deal para generar un resumen ejecutivo de alto nivel para inversionistas.";
    placeholderText = "Ej: Resume los puntos clave de esta oportunidad de inversión para el comité...";
    buttonLabel = "Generar Resumen";
  }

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
      <div className="bg-gray-800 rounded-xl shadow-2xl border border-pink-500/30 w-full max-w-lg flex flex-col overflow-hidden transform transition-all scale-100">
        {/* Header */}
        <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center gap-3">
            <div className="p-2 bg-pink-500/20 rounded-lg">
                <MergersIcon className="w-6 h-6 text-pink-400" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">{headerTitle}</h2>
                <p className="text-xs text-pink-400 font-mono uppercase tracking-wider">{headerSubtitle}</p>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-300">
                {descriptionText}
            </p>

            {/* Drop Zone */}
            <div 
                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${file ? 'border-pink-500 bg-pink-500/10' : 'border-gray-600 hover:border-pink-400 hover:bg-gray-700/50'}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
            >
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept=".pdf,.doc,.docx,.txt,.xls,.xlsx" 
                />
                
                {file ? (
                    <div className="flex flex-col items-center animate-in zoom-in duration-200">
                        <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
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
                        <span className="text-xs text-gray-500 mt-1">Soporta PDF, Word, TXT, Excel</span>
                    </>
                )}
            </div>

            {/* Context Input */}
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                    Detalles de la Operación (Opcional)
                </label>
                <textarea 
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder={placeholderText}
                    className="w-full h-24 p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all resize-none text-sm placeholder-gray-600"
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
                className="px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-500 hover:to-pink-400 rounded-lg shadow-lg hover:shadow-pink-500/20 transition-all transform hover:-translate-y-0.5"
            >
                {buttonLabel}
            </button>
        </div>
      </div>
    </div>
  );
};
