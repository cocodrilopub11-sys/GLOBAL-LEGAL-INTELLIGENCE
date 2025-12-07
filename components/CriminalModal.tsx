
import React, { useState, useRef } from 'react';
import { CriminalIcon } from './CriminalIcon';
import { PaperclipIcon } from './PaperclipIcon';

interface CriminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (file: File | null, context: string) => void;
  branchName: string;
  mode?: 'analysis' | 'classification' | 'defense' | 'prosecution' | 'calculation' | 'litigation' | 'negotiation' | 'evidence';
}

export const CriminalModal: React.FC<CriminalModalProps> = ({ isOpen, onClose, onSubmit, branchName, mode = 'analysis' }) => {
  const [file, setFile] = useState<File | null>(null);
  const [context, setContext] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  let headerTitle = "Análisis Penal";
  let headerSubtitle = `Protocolo de Riesgo - ${branchName}`;
  let descriptionText = "Sube la denuncia, carpeta de investigación o describe los hechos para analizar riesgos penales.";
  let placeholderText = "Ej: Describe los hechos ocurridos, personas involucradas y pruebas disponibles...";
  let buttonLabel = "Analizar Riesgo";

  if (mode === 'classification') {
    headerTitle = "Tipificación Delictiva";
    headerSubtitle = `Protocolo de Clasificación - ${branchName}`;
    descriptionText = "Proporciona los hechos para determinar si constituyen un delito y cuál es su calificación jurídica exacta.";
    placeholderText = "Ej: Sustracción de bienes sin violencia por empleado de confianza...";
    buttonLabel = "Tipificar Delito";
  } else if (mode === 'defense') {
    headerTitle = "Estrategia de Defensa";
    headerSubtitle = `Protocolo de Defensa Expert - ${branchName}`;
    descriptionText = "Sube la acusación o describe la imputación para diseñar una estrategia de defensa técnica sólida.";
    placeholderText = "Ej: Imputación por fraude fiscal, necesitamos argumentos para desvirtuar el dolo...";
    buttonLabel = "Diseñar Defensa";
  } else if (mode === 'prosecution') {
    headerTitle = "Estrategia de Querellante";
    headerSubtitle = `Protocolo de Acusación - ${branchName}`;
    descriptionText = "Diseña una estrategia ofensiva para perseguir delitos y asegurar la condena del imputado.";
    placeholderText = "Ej: Querella por estafa piramidal, necesitamos asegurar la prisión preventiva...";
    buttonLabel = "Crear Estrategia";
  } else if (mode === 'calculation') {
    headerTitle = "Cálculo de Pena";
    headerSubtitle = `Protocolo de Sentencia - ${branchName}`;
    descriptionText = "Calcula los riesgos concretos de pena, atenuantes, agravantes y posibles beneficios carcelarios.";
    placeholderText = "Ej: Robo con intimidación, primerizo, con colaboración sustancial...";
    buttonLabel = "Calcular Pena";
  } else if (mode === 'litigation') {
    headerTitle = "Litigación Oral";
    headerSubtitle = `Protocolo de Juicio - ${branchName}`;
    descriptionText = "Prepara interrogatorios, contrainterrogatorios y alegatos de clausura para el juicio oral.";
    placeholderText = "Ej: Preparar interrogatorio para el perito contable de la contraparte...";
    buttonLabel = "Preparar Litigio";
  } else if (mode === 'negotiation') {
    headerTitle = "Negociación Penal";
    headerSubtitle = `Protocolo de Acuerdos - ${branchName}`;
    descriptionText = "Diseña estrategias para lograr acuerdos reparatorios, suspensión condicional o procedimientos abreviados.";
    placeholderText = "Ej: Imputado dispuesto a pagar, buscamos suspensión condicional del procedimiento...";
    buttonLabel = "Diseñar Acuerdo";
  } else if (mode === 'evidence') {
    headerTitle = "Análisis de Evidencia";
    headerSubtitle = `Protocolo Probatorio - ${branchName}`;
    descriptionText = "Evalúa la admisibilidad, peso y credibilidad de las pruebas de cargo y descargo.";
    placeholderText = "Ej: Analiza la legalidad de esta escucha telefónica o la credibilidad de este testigo...";
    buttonLabel = "Evaluar Prueba";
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
      <div className="bg-gray-800 rounded-xl shadow-2xl border border-stone-500/30 w-full max-w-lg flex flex-col overflow-hidden transform transition-all scale-100">
        {/* Header */}
        <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center gap-3">
            <div className="p-2 bg-stone-500/20 rounded-lg">
                <CriminalIcon className="w-6 h-6 text-stone-400" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">{headerTitle}</h2>
                <p className="text-xs text-stone-400 font-mono uppercase tracking-wider">{headerSubtitle}</p>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-300">
                {descriptionText}
            </p>

            {/* Drop Zone */}
            <div 
                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${file ? 'border-stone-500 bg-stone-500/10' : 'border-gray-600 hover:border-stone-400 hover:bg-gray-700/50'}`}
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
                        <div className="w-12 h-12 bg-stone-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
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
                <label className="block text-sm font-medium text-gray-400 mb-1">
                    Hechos / Detalle de la Imputación (Opcional)
                </label>
                <textarea 
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder={placeholderText}
                    className="w-full h-24 p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500 transition-all resize-none text-sm placeholder-gray-600"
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
                className="px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-stone-600 to-stone-500 hover:from-stone-500 hover:to-stone-400 rounded-lg shadow-lg hover:shadow-stone-500/20 transition-all transform hover:-translate-y-0.5"
            >
                {buttonLabel}
            </button>
        </div>
      </div>
    </div>
  );
};
