
import React, { useState, useRef } from 'react';
import { CorporateIcon } from './CorporateIcon';
import { PaperclipIcon } from './PaperclipIcon';

interface CorporateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (file: File | null, context: string) => void;
  branchName: string;
  mode?: 'incorporation' | 'governance' | 'minutes' | 'contracts' | 'shareholders' | 'audit' | 'policies' | 'restructuring';
}

export const CorporateModal: React.FC<CorporateModalProps> = ({ isOpen, onClose, onSubmit, branchName, mode = 'incorporation' }) => {
  const [file, setFile] = useState<File | null>(null);
  const [context, setContext] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  let headerTitle = "Constitución de Sociedad";
  let headerSubtitle = `Protocolo Corporativo - ${branchName}`;
  let descriptionText = "Describe el tipo de empresa, socios y capital para generar estatutos y documentos de constitución.";
  let placeholderText = "Ej: Sociedad Anónima, 3 socios, capital $10M, rubro tecnológico...";
  let buttonLabel = "Generar Estatutos";

  if (mode === 'governance') {
    headerTitle = "Gobierno Corporativo";
    headerSubtitle = `Protocolo de Gestión - ${branchName}`;
    descriptionText = "Define la estructura de administración para crear reglas, comités y protocolos de gobierno.";
    placeholderText = "Ej: Directorio de 5 miembros, necesitamos comité de auditoría y reglas de conflicto de interés...";
    buttonLabel = "Crear Reglas";
  } else if (mode === 'minutes') {
    headerTitle = "Actas de Directorio/Junta";
    headerSubtitle = `Protocolo de Secretaría - ${branchName}`;
    descriptionText = "Sube la agenda o los puntos tratados para redactar el acta formal de la reunión.";
    placeholderText = "Ej: Junta Ordinaria de Accionistas, se aprobó balance y reparto de dividendos...";
    buttonLabel = "Redactar Acta";
  } else if (mode === 'contracts') {
    headerTitle = "Contratos Comerciales";
    headerSubtitle = `Protocolo Contractual - ${branchName}`;
    descriptionText = "Describe el acuerdo comercial para redactar o mejorar un contrato B2B.";
    placeholderText = "Ej: Contrato de distribución exclusiva con proveedor internacional...";
    buttonLabel = "Generar Contrato";
  } else if (mode === 'shareholders') {
    headerTitle = "Pacto de Accionistas";
    headerSubtitle = `Protocolo de Socios - ${branchName}`;
    descriptionText = "Define las reglas entre socios (drag-along, tag-along, salidas) para redactar el acuerdo.";
    placeholderText = "Ej: Bloqueo de venta por 2 años, preferencia de compra para fundadores...";
    buttonLabel = "Crear Pacto";
  } else if (mode === 'audit') {
    headerTitle = "Auditoría Legal Interna";
    headerSubtitle = `Protocolo de Revisión - ${branchName}`;
    descriptionText = "Sube documentos corporativos para auditar el cumplimiento legal interno y detectar falencias.";
    placeholderText = "Ej: Revisa si los poderes vigentes y los libros de actas están al día...";
    buttonLabel = "Auditar Empresa";
  } else if (mode === 'policies') {
    headerTitle = "Políticas Administrativas";
    headerSubtitle = `Protocolo Interno - ${branchName}`;
    descriptionText = "Describe el área a regular para generar políticas internas claras y ejecutables.";
    placeholderText = "Ej: Política de gastos de viaje, uso de vehículos corporativos, teletrabajo...";
    buttonLabel = "Generar Política";
  } else if (mode === 'restructuring') {
    headerTitle = "Reorganización Empresarial";
    headerSubtitle = `Protocolo de Estructura - ${branchName}`;
    descriptionText = "Describe la situación actual y el objetivo para diseñar un plan de reorganización societaria.";
    placeholderText = "Ej: Fusión de dos filiales para eficiencia operativa y reducción de costos...";
    buttonLabel = "Crear Plan";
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
      <div className="bg-gray-800 rounded-xl shadow-2xl border border-zinc-500/30 w-full max-w-lg flex flex-col overflow-hidden transform transition-all scale-100">
        {/* Header */}
        <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center gap-3">
            <div className="p-2 bg-zinc-500/20 rounded-lg">
                <CorporateIcon className="w-6 h-6 text-zinc-400" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">{headerTitle}</h2>
                <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">{headerSubtitle}</p>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-300">
                {descriptionText}
            </p>

            {/* Drop Zone */}
            <div 
                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${file ? 'border-zinc-500 bg-zinc-500/10' : 'border-gray-600 hover:border-zinc-400 hover:bg-gray-700/50'}`}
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
                        <div className="w-12 h-12 bg-zinc-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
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
                    Instrucciones / Detalles (Opcional)
                </label>
                <textarea 
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder={placeholderText}
                    className="w-full h-24 p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-zinc-500 focus:border-zinc-500 transition-all resize-none text-sm placeholder-gray-600"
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
                className="px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-zinc-600 to-zinc-500 hover:from-zinc-500 hover:to-zinc-400 rounded-lg shadow-lg hover:shadow-zinc-500/20 transition-all transform hover:-translate-y-0.5"
            >
                {buttonLabel}
            </button>
        </div>
      </div>
    </div>
  );
};
