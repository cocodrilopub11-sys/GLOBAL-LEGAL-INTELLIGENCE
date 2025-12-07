
import React, { useState, useRef } from 'react';
import { EmploymentIcon } from './EmploymentIcon';
import { PaperclipIcon } from './PaperclipIcon';

interface EmploymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (file: File | null, context: string) => void;
  branchName: string;
  mode?: 'conflict' | 'dismissal' | 'letter' | 'calc' | 'harassment' | 'contract' | 'audit' | 'investigation';
}

export const EmploymentModal: React.FC<EmploymentModalProps> = ({ isOpen, onClose, onSubmit, branchName, mode = 'conflict' }) => {
  const [file, setFile] = useState<File | null>(null);
  const [context, setContext] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  let headerTitle = "Conflicto Laboral";
  let headerSubtitle = `Protocolo de Análisis - ${branchName}`;
  let descriptionText = "Sube contratos, cartas o evidencia para analizar un conflicto entre empleador y trabajador.";
  let placeholderText = "Ej: Describe el conflicto, el puesto de trabajo y la antigüedad...";
  let buttonLabel = "Analizar Conflicto";

  if (mode === 'dismissal') {
    headerTitle = "Análisis de Despido";
    headerSubtitle = `Protocolo de Legalidad - ${branchName}`;
    descriptionText = "Sube la carta de despido o describe la situación para evaluar si es injustificado o legal.";
    placeholderText = "Ej: Fui despedido por necesidades de la empresa, pero contrataron a alguien más...";
    buttonLabel = "Evaluar Despido";
  } else if (mode === 'letter') {
    headerTitle = "Carta de Despido";
    headerSubtitle = `Protocolo de Redacción - ${branchName}`;
    descriptionText = "Proporciona los hechos y la causal legal para redactar una carta de despido formal y sólida.";
    placeholderText = "Ej: Despido por ausencias injustificadas (3 días seguidos), empleado Juan Pérez...";
    buttonLabel = "Redactar Carta";
  } else if (mode === 'calc') {
    headerTitle = "Cálculo de Finiquito";
    headerSubtitle = `Protocolo de Liquidación - ${branchName}`;
    descriptionText = "Ingresa los datos salariales y de antigüedad para calcular las indemnizaciones legales estimadas.";
    placeholderText = "Ej: Salario $1500, fecha inicio 01/01/2020, fecha fin 30/11/2024, causal despido...";
    buttonLabel = "Calcular";
  } else if (mode === 'harassment') {
    headerTitle = "Acoso Laboral";
    headerSubtitle = `Protocolo de Protección - ${branchName}`;
    descriptionText = "Describe situaciones de hostigamiento o acoso para evaluar medidas legales y de protección.";
    placeholderText = "Ej: Mi jefe me grita frente a todos y me quita funciones sin razón...";
    buttonLabel = "Analizar Acoso";
  } else if (mode === 'contract') {
    headerTitle = "Contrato de Trabajo";
    headerSubtitle = `Protocolo de Redacción - ${branchName}`;
    descriptionText = "Proporciona los detalles del puesto para generar un contrato laboral completo y profesional.";
    placeholderText = "Ej: Cargo: Desarrollador, Sueldo: $2000, Horario: Remoto, Inicio: Inmediato...";
    buttonLabel = "Generar Contrato";
  } else if (mode === 'audit') {
    headerTitle = "Auditoría Laboral";
    headerSubtitle = `Protocolo de Compliance - ${branchName}`;
    descriptionText = "Sube reglamentos, listas de contratos o describe políticas para detectar riesgos de incumplimiento.";
    placeholderText = "Ej: Revisa este reglamento interno o lista de beneficios para asegurar cumplimiento...";
    buttonLabel = "Auditar Cumplimiento";
  } else if (mode === 'investigation') {
    headerTitle = "Investigación Interna";
    headerSubtitle = `Protocolo de Denuncia - ${branchName}`;
    descriptionText = "Describe una denuncia o sospecha para generar un protocolo de investigación laboral paso a paso.";
    placeholderText = "Ej: Denuncia por maltrato, robo hormiga, acoso sexual...";
    buttonLabel = "Generar Protocolo";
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
      <div className="bg-gray-800 rounded-xl shadow-2xl border border-cyan-500/30 w-full max-w-lg flex flex-col overflow-hidden transform transition-all scale-100">
        {/* Header */}
        <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center gap-3">
            <div className="p-2 bg-cyan-500/20 rounded-lg">
                <EmploymentIcon className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">{headerTitle}</h2>
                <p className="text-xs text-cyan-400 font-mono uppercase tracking-wider">{headerSubtitle}</p>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-300">
                {descriptionText}
            </p>

            {/* Drop Zone */}
            <div 
                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${file ? 'border-cyan-500 bg-cyan-500/10' : 'border-gray-600 hover:border-cyan-400 hover:bg-gray-700/50'}`}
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
                        <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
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
                    Detalles del Caso / Instrucciones (Opcional)
                </label>
                <textarea 
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder={placeholderText}
                    className="w-full h-24 p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all resize-none text-sm placeholder-gray-600"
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
                className="px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 rounded-lg shadow-lg hover:shadow-cyan-500/20 transition-all transform hover:-translate-y-0.5"
            >
                {buttonLabel}
            </button>
        </div>
      </div>
    </div>
  );
};