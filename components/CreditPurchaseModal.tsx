
import React from 'react';
import { useCredits } from '../contexts/CreditContext';

interface CreditPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreditPurchaseModal: React.FC<CreditPurchaseModalProps> = ({ isOpen, onClose }) => {
  const { addCredits } = useCredits();

  if (!isOpen) return null;

  const handlePurchase = (amount: number) => {
    addCredits(amount);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#0F0F13] rounded-2xl shadow-2xl border border-purple-500/20 w-full max-w-2xl overflow-hidden relative">
        
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="p-8 relative z-10">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Recargar Créditos</h2>
                    <p className="text-sm text-gray-400">Selecciona un paquete para continuar operando en Global Legal Intelligence.</p>
                </div>
                <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Pack 1 */}
                <button 
                    onClick={() => handlePurchase(100)}
                    className="group relative flex flex-col items-center p-6 bg-gray-800/50 hover:bg-gray-800 border border-white/5 hover:border-purple-500/50 rounded-xl transition-all duration-300"
                >
                    <div className="text-3xl mb-2">🪙</div>
                    <div className="text-xl font-bold text-white mb-1">100 Créditos</div>
                    <div className="text-sm text-gray-400 mb-4">Plan Básico</div>
                    <div className="mt-auto px-4 py-1.5 bg-white/5 group-hover:bg-purple-600 group-hover:text-white text-gray-300 text-sm font-semibold rounded-full transition-colors">
                        $9.99
                    </div>
                </button>

                {/* Pack 2 (Popular) */}
                <button 
                    onClick={() => handlePurchase(250)}
                    className="group relative flex flex-col items-center p-6 bg-gradient-to-b from-purple-900/20 to-gray-800/50 hover:bg-gray-800 border border-purple-500/40 hover:border-purple-500 rounded-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                    <div className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">
                        POPULAR
                    </div>
                    <div className="text-3xl mb-2">💰</div>
                    <div className="text-xl font-bold text-white mb-1">250 Créditos</div>
                    <div className="text-sm text-gray-400 mb-4">Plan Profesional</div>
                    <div className="mt-auto px-4 py-1.5 bg-purple-600 text-white text-sm font-semibold rounded-full shadow-lg shadow-purple-600/20">
                        $19.99
                    </div>
                </button>

                {/* Pack 3 */}
                <button 
                    onClick={() => handlePurchase(1000)}
                    className="group relative flex flex-col items-center p-6 bg-gray-800/50 hover:bg-gray-800 border border-white/5 hover:border-yellow-500/50 rounded-xl transition-all duration-300"
                >
                    <div className="text-3xl mb-2">💎</div>
                    <div className="text-xl font-bold text-white mb-1">1000 Créditos</div>
                    <div className="text-sm text-gray-400 mb-4">Plan Firma</div>
                    <div className="mt-auto px-4 py-1.5 bg-white/5 group-hover:bg-yellow-600 group-hover:text-white text-gray-300 text-sm font-semibold rounded-full transition-colors">
                        $69.99
                    </div>
                </button>
            </div>

            <div className="mt-8 text-center">
                <p className="text-xs text-gray-500">
                    Secure Payment by Stripe • Global Legal Intelligence ©
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};
