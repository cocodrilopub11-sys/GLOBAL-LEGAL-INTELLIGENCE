
import React from 'react';

interface SuccessMeterProps {
  plaintiffScore: number;
  defendantScore: number;
}

export const SuccessMeter: React.FC<SuccessMeterProps> = ({ plaintiffScore, defendantScore }) => {
  
  // Determinar color y estado basado en el puntaje del Demandante (perspectiva del usuario)
  // Nota: Asumimos que el usuario suele identificarse con la barra izquierda (Plaintiff/Demandante) para el color principal,
  // pero el diseño muestra ambos lados.
  const getStatusColor = (score: number) => {
    if (score >= 80) return { bg: 'bg-green-500', text: 'text-green-400', border: 'border-green-500/30', glow: 'shadow-green-500/20' };
    if (score >= 61) return { bg: 'bg-orange-500', text: 'text-orange-400', border: 'border-orange-500/30', glow: 'shadow-orange-500/20' };
    if (score >= 21) return { bg: 'bg-yellow-500', text: 'text-yellow-400', border: 'border-yellow-500/30', glow: 'shadow-yellow-500/20' };
    return { bg: 'bg-red-600', text: 'text-red-500', border: 'border-red-600/30', glow: 'shadow-red-600/20' };
  };

  const status = getStatusColor(plaintiffScore);

  // Calcular "Volatilidad Procesal" (Cercanía al 50%)
  // Si es 50-50, volatilidad máxima. Si es 100-0, volatilidad mínima.
  const volatility = 100 - Math.abs(plaintiffScore - defendantScore);
  
  const getRiskLabel = (vol: number) => {
      if (vol < 20) return "BAJA (Sentencia Previsible)";
      if (vol < 50) return "MEDIA (Depende de Prueba)";
      return "CRÍTICA (Incertidumbre Alta)";
  };

  const getVerdictLabel = (pScore: number) => {
      if (pScore >= 90) return "VICTORIA CONTUNDENTE";
      if (pScore >= 75) return "PROYECCIÓN FAVORABLE";
      if (pScore >= 60) return "VENTAJA TÉCNICA";
      if (pScore >= 45) return "DISPUTA REÑIDA";
      if (pScore >= 25) return "DESVENTAJA SEVERA";
      return "RIESGO DE DESESTIMACIÓN";
  };

  return (
    <div className={`mt-6 overflow-hidden rounded-lg border ${status.border} bg-gray-900 relative font-mono`}>
      {/* Header Técnico */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800/80 border-b border-gray-700">
        <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${status.bg} animate-pulse`}></div>
            <span className="text-xs font-bold text-gray-300 tracking-widest uppercase">ANÁLISIS FORENSE DE PROBABILIDAD</span>
        </div>
        <span className="text-[10px] text-gray-500">ALG-V2.5-PERICIAL</span>
      </div>

      <div className="p-5 relative">
        {/* Grid Background Effect */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(#4b5563 1px, transparent 1px), linear-gradient(90deg, #4b5563 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

        {/* Main Metrics Row */}
        <div className="flex justify-between items-end mb-2 relative z-10">
            <div className="text-left">
                <div className="text-[10px] text-gray-400 uppercase mb-1">Índice Demandante</div>
                <div className={`text-3xl font-black ${status.text} tabular-nums tracking-tighter`}>
                    {plaintiffScore.toFixed(1)}%
                </div>
            </div>
            <div className="text-right">
                <div className="text-[10px] text-gray-400 uppercase mb-1">Resistencia Demandado</div>
                <div className="text-3xl font-black text-gray-400 tabular-nums tracking-tighter">
                    {defendantScore.toFixed(1)}%
                </div>
            </div>
        </div>

        {/* The Bar */}
        <div className="h-4 bg-gray-800 rounded-sm overflow-hidden flex relative shadow-inner mb-4">
            {/* Markers */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-500/50 z-20"></div>
            <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gray-700/30 z-10"></div>
            <div className="absolute left-3/4 top-0 bottom-0 w-px bg-gray-700/30 z-10"></div>

            <div 
                style={{ width: `${plaintiffScore}%` }} 
                className={`h-full ${status.bg} relative transition-all duration-1000 ease-out`}
            >
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/50 shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
            </div>
        </div>

        {/* Secondary Data Grid */}
        <div className="grid grid-cols-2 gap-4 relative z-10 mt-4 border-t border-gray-700/50 pt-3">
            <div>
                <div className="text-[10px] text-gray-500 uppercase">Veredicto Técnico</div>
                <div className={`text-xs font-bold ${status.text} mt-0.5`}>
                    {getVerdictLabel(plaintiffScore)}
                </div>
            </div>
            <div className="text-right">
                <div className="text-[10px] text-gray-500 uppercase">Volatilidad Procesal</div>
                <div className="text-xs font-bold text-blue-300 mt-0.5">
                    {getRiskLabel(volatility)}
                </div>
            </div>
        </div>
      </div>
      
      {/* Footer Warning */}
      <div className="px-4 py-1.5 bg-black/40 text-[9px] text-gray-600 text-center uppercase tracking-widest">
        Proyección basada en variables litigiosas detectadas
      </div>
    </div>
  );
};
