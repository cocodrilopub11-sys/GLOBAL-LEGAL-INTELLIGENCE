
import React, { useState, useEffect } from 'react';
import { Message } from '../types';
import { Branch } from './BranchSelector';

export interface SavedCase {
    id: string;
    caratula: string;
    branch: Branch;
    messages: Message[];
    startDate: string;
    lastUpdate: string;
}

interface CaseHistoryProps {
    isOpen: boolean;
    onClose: () => void;
    onLoadCase: (savedCase: SavedCase) => void;
}

export const CaseHistory: React.FC<CaseHistoryProps> = ({ isOpen, onClose, onLoadCase }) => {
    const [cases, setCases] = useState<SavedCase[]>([]);

    useEffect(() => {
        if (isOpen) {
            const storedCases = localStorage.getItem('justice_bot_cases');
            if (storedCases) {
                try {
                    const parsedCases = JSON.parse(storedCases);
                    // Sort by last update (newest first)
                    parsedCases.sort((a: SavedCase, b: SavedCase) => 
                        new Date(b.lastUpdate).getTime() - new Date(a.lastUpdate).getTime()
                    );
                    setCases(parsedCases);
                } catch (e) {
                    console.error("Error parsing cases", e);
                }
            }
        }
    }, [isOpen]);

    const handleDelete = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm("¿Estás seguro de eliminar este caso del historial?")) {
            const newCases = cases.filter(c => c.id !== id);
            setCases(newCases);
            localStorage.setItem('justice_bot_cases', JSON.stringify(newCases));
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="bg-gray-800 rounded-xl shadow-2xl border border-blue-500/30 w-full max-w-2xl max-h-[80vh] flex flex-col">
                <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Historial de Casos
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6">
                    {cases.length === 0 ? (
                        <div className="text-center text-gray-500 py-10">
                            <p>No hay casos guardados en el historial.</p>
                            <p className="text-sm mt-2">Guarda un caso usando el botón de guardar en el chat.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {cases.map((c) => (
                                <div 
                                    key={c.id} 
                                    onClick={() => onLoadCase(c)}
                                    className="bg-gray-900/50 border border-gray-700 hover:border-blue-500/50 rounded-lg p-4 cursor-pointer transition-all hover:bg-gray-800 group relative"
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-lg font-bold text-blue-300 mb-1">{c.caratula}</h3>
                                            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                                                <span className="flex items-center gap-1">
                                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                    Sucursal: {c.branch}
                                                </span>
                                                <span>Inicio: {c.startDate}</span>
                                                <span>Actualizado: {c.lastUpdate}</span>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={(e) => handleDelete(c.id, e)}
                                            className="p-2 text-gray-500 hover:text-red-400 transition-colors z-10"
                                            title="Eliminar caso"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                
                <div className="p-4 border-t border-gray-700 bg-gray-800/50 text-center text-xs text-gray-500">
                    Los casos se guardan localmente en este navegador.
                </div>
            </div>
        </div>
    );
};
