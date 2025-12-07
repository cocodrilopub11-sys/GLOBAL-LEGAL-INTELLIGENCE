
import React, { useState, useRef } from 'react';
import { TaxIcon } from './TaxIcon';
import { PaperclipIcon } from './PaperclipIcon';

interface TaxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (file: File | null, context: string) => void;
  branchName: string;
  mode?: 'analysis' | 'planning' | 'audit' | 'defense' | 'efficiency' | 'compliance';
}

export const TaxModal: React.FC<TaxModalProps> = ({ isOpen, onClose, onSubmit, branchName, mode = 'analysis' }) => {
  const [file, setFile] = useState<File | null>(null);
  const [context, setContext] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  let headerTitle = "Análisis Fiscal";
  let headerSubtitle = `Protocolo Tributario - ${branchName}`;
  let descriptionText = "Sube balances, declaraciones o describe tu situación para identificar obligaciones y riesgos fiscales.";
  let placeholderText = "Ej: Analiza las implicancias fiscales de esta venta de acciones o de recibir ingresos del extranjero...";
  let buttonLabel = "Analizar Impuestos";

  if (mode === 'planning') {
    headerTitle = "Planificación Fiscal";
    headerSubtitle = `Protocolo de Ahorro Legal - ${branchName}`;
    descriptionText = "Proporciona datos financieros para diseñar estrategias de elusión legítima y optimización tributaria.";
    placeholderText = "Ej: Busco reducir la carga fiscal de mi empresa mediante holding o beneficios de inversión...";
    buttonLabel = "Crear Plan";
  } else if (mode === 'audit') {
    headerTitle = "Riesgo de Auditoría";
    headerSubtitle = `Protocolo de Defensa - ${branchName}`;
    descriptionText = "Evalúa la probabilidad de ser fiscalizado por la autoridad tributaria y prepara defensas preventivas.";
    placeholderText = "Ej: Tengo gastos rechazados y operaciones con paraísos fiscales, evalúa mi riesgo...";
    buttonLabel = "Evaluar Riesgo";
  } else if (mode === 'defense') {
    headerTitle = "Litigio Tributario";
    headerSubtitle = `Protocolo de Defensa - ${branchName}`;
    descriptionText = "Sube notificaciones, liquidaciones o giros para diseñar una estrategia de defensa ante la autoridad fiscal.";
    placeholderText = "Ej: Me notificaron una diferencia de impuestos por gastos rechazados...";
    buttonLabel = "Diseñar Defensa";
  } else if (mode === 'efficiency') {
    headerTitle = "Eficiencia Tributaria";
    headerSubtitle = `Protocolo de Optimización - ${branchName}`;
    descriptionText = "Describe tu estructura societaria o modelo de negocio para evaluar su eficiencia y detectar riesgos.";
    placeholderText = "Ej: Opero como persona natural pero tengo altos ingresos, ¿debería crear una sociedad?";
    buttonLabel = "Evaluar Eficiencia";
  } else if (mode === 'compliance') {
    headerTitle = "Auditoría de Cumplimiento";
    headerSubtitle = `Protocolo de Revisión - ${branchName}`;
    descriptionText = "Sube registros de compra/venta o describe procedimientos para detectar errores en IVA o facturación.";
    placeholderText = "Ej: Revisa si estamos aplicando bien el crédito fiscal en estas operaciones...";
    buttonLabel = "Revisar Cumplimiento";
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
      <div className="bg-gray-800 rounded-xl shadow-2xl border border-green-500/30 w-full max-w-lg flex flex-col overflow-hidden transform transition-all scale-100">
        {/* Header */}
        <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
                <TaxIcon className="w-6 h-6 text-green-500" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">{headerTitle}</h2>
                <p className="text-xs text-green-500 font-mono uppercase tracking-wider">{headerSubtitle}</p>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-300">
                {descriptionText}
            </p>

            {/* Drop Zone */}
            <div 
                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${file ? 'border-green-500 bg-green-500/10' : 'border-gray-600 hover:border-green-500 hover:bg-gray-700/50'}`}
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
                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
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
                    Detalles Financieros / Consultas (Opcional)
                </label>
                <textarea 
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder={placeholderText}
                    className="w-full h-24 p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all resize-none text-sm placeholder-gray-600"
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
                className="px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 rounded-lg shadow-lg hover:shadow-green-500/20 transition-all transform hover:-translate-y-0.5"
            >
                {buttonLabel}
            </button>
        </div>
      </div>
    </div>
  );
};
