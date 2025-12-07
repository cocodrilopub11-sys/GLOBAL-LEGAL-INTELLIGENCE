
import React, { useState, useRef } from 'react';
import { ComplianceIcon } from './ComplianceIcon';
import { PaperclipIcon } from './PaperclipIcon';

interface ComplianceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (file: File | null, context: string) => void;
  branchName: string;
  mode?: 'risk' | 'investigation' | 'evaluation' | 'program' | 'matrix' | 'remediation';
}

export const ComplianceModal: React.FC<ComplianceModalProps> = ({ isOpen, onClose, onSubmit, branchName, mode = 'risk' }) => {
  const [file, setFile] = useState<File | null>(null);
  const [context, setContext] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const isRisk = mode === 'risk';
  const isInvestigation = mode === 'investigation';
  
  let headerTitle = "Compliance Corporativo (Risk Guard)";
  let headerSubtitle = `Protocolo de Mapeo de Riesgos - ${branchName}`;
  let descriptionText = "Sube políticas internas, contratos o documentos corporativos para identificar riesgos de corrupción, fraude y lavado de activos.";
  let placeholderText = "Ej: Evalúa riesgos de conflicto de interés en el área de compras...";
  let buttonLabel = "Analizar Riesgos";

  if (isInvestigation) {
    headerTitle = "Investigación Interna";
    headerSubtitle = `Protocolo de Investigación - ${branchName}`;
    descriptionText = "Sube evidencia, denuncias o documentos relevantes para estructurar un plan de investigación forense completo.";
    placeholderText = "Ej: Denuncia por acoso laboral en el departamento de ventas, sospecha de fraude en proveedores...";
    buttonLabel = "Iniciar Investigación";
  } else if (mode === 'evaluation') {
    headerTitle = "Evaluación de Incumplimiento";
    headerSubtitle = `Protocolo de Auditoría Normativa - ${branchName}`;
    descriptionText = "Sube evidencia o describe una situación para determinar si existen violaciones normativas específicas y sus consecuencias.";
    placeholderText = "Ej: Analiza si esta práctica de contratación infringe la ley laboral, o si este vertido incumple normas ambientales...";
    buttonLabel = "Evaluar Incumplimiento";
  } else if (mode === 'program') {
    headerTitle = "Programa de Cumplimiento";
    headerSubtitle = `Protocolo de Arquitectura Corporativa - ${branchName}`;
    descriptionText = "Sube información corporativa para diseñar un sistema de gestión de cumplimiento completo desde cero.";
    placeholderText = "Ej: Empresa de logística internacional con 200 empleados, operando en puertos...";
    buttonLabel = "Generar Programa";
  } else if (mode === 'matrix') {
    headerTitle = "Matriz de Riesgos";
    headerSubtitle = `Protocolo de Auditoría - ${branchName}`;
    descriptionText = "Genera una matriz de riesgos cuantitativa (Impacto x Probabilidad) para evaluar amenazas específicas.";
    placeholderText = "Ej: Matriz de riesgos para un proyecto de software financiero, o para la fusión de dos empresas...";
    buttonLabel = "Generar Matriz";
  } else if (mode === 'remediation') {
    headerTitle = "Plan de Remediación";
    headerSubtitle = `Protocolo de Gestión de Crisis - ${branchName}`;
    descriptionText = "Sube informes de auditoría o describe incidentes para generar un plan de acción correctiva urgente.";
    placeholderText = "Ej: Hallazgos críticos en auditoría AML, brecha de seguridad en datos de clientes...";
    buttonLabel = "Generar Plan";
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
      <div className="bg-gray-800 rounded-xl shadow-2xl border border-slate-500/30 w-full max-w-lg flex flex-col overflow-hidden transform transition-all scale-100">
        {/* Header */}
        <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center gap-3">
            <div className="p-2 bg-slate-500/20 rounded-lg">
                <ComplianceIcon className="w-6 h-6 text-slate-400" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">{headerTitle}</h2>
                <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">{headerSubtitle}</p>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-300">
                {descriptionText}
            </p>

            {/* Drop Zone */}
            <div 
                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${file ? 'border-slate-500 bg-slate-500/10' : 'border-gray-600 hover:border-slate-400 hover:bg-gray-700/50'}`}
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
                        <div className="w-12 h-12 bg-slate-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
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
                    {mode === 'evaluation' ? 'Normas o Hechos a Evaluar (Opcional)' : (isRisk ? 'Áreas Críticas a Evaluar (Opcional)' : (mode === 'program' ? 'Contexto de la Empresa (Opcional)' : (mode === 'matrix' ? 'Contexto del Proyecto/Empresa (Opcional)' : (mode === 'remediation' ? 'Fallas o Incidentes Detectados (Opcional)' : 'Resumen del Caso / Sospechas (Opcional)'))))}
                </label>
                <textarea 
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder={placeholderText}
                    className="w-full h-24 p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition-all resize-none text-sm placeholder-gray-600"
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
                className="px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-slate-600 to-slate-500 hover:from-slate-500 hover:to-slate-400 rounded-lg shadow-lg hover:shadow-slate-500/20 transition-all transform hover:-translate-y-0.5"
            >
                {buttonLabel}
            </button>
        </div>
      </div>
    </div>
  );
};
