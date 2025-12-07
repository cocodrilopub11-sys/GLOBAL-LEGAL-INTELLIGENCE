import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { BrandingIcon } from './BrandingIcon';

interface BrandingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandingModal: React.FC<BrandingModalProps> = ({ isOpen, onClose }) => {
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});
  const [images, setImages] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const generateLogo = async (version: 'black' | 'gold' | 'white') => {
    setError(null);
    setLoadingMap(prev => ({ ...prev, [version]: true }));

    try {
        // 1. Check/Request API Key for high-quality image model
        const win = window as any;
        if (win.aistudio) {
            const hasKey = await win.aistudio.hasSelectedApiKey();
            if (!hasKey) {
                await win.aistudio.openSelectKey();
                // Check again to be sure, or just proceed assuming user selected it
            }
        }

        // 2. Initialize AI with the key from environment (which gets updated by the picker)
        const apiKey = process.env.API_KEY;
        if (!apiKey) throw new Error("API Key not found.");
        const ai = new GoogleGenAI({ apiKey });

        // 3. Define Prompts based on "GLOBAL LEGAL INTELLIGENCE" specs
        let prompt = "";
        if (version === 'black') {
            prompt = "Ultra Premium 3D logo for 'GLOBAL LEGAL INTELLIGENCE', slogan 'Tu estudio jurídico completo en un solo bot'. Style: Top-tier International law firm. Deep black graphite background. Realistic metallic gold 3D letters, polished finish, elegant modern serif typography. Icon: Modern scales fused with a digital brain/circuit representing legal intelligence. Studio lighting, soft shadows, luxury corporate feel, hyper-realistic 8k render, centered.";
        } else if (version === 'gold') {
            prompt = "Ultra Premium 3D logo for 'GLOBAL LEGAL INTELLIGENCE', slogan 'Tu estudio jurídico completo en un solo bot'. Style: Global law firm. Golden metallic background with brushed texture. Monochromatic gold palette, matte vs polished contrast. Elegant serif typography. Icon: Stylized 3D globe representing global reach fused with legal pillar. Luxury, premium, expensive look, hyper-realistic 8k render, centered.";
        } else {
            prompt = "Ultra Premium 3D logo for 'GLOBAL LEGAL INTELLIGENCE', slogan 'Tu estudio jurídico completo en un solo bot'. Style: Elite law firm. Clean white marble background. Realistic platinum silver 3D letters, high contrast, sharp shadows. Elegant serif typography. Icon: 'GLI' monogram with metallic finish. Bright studio lighting, corporate excellence, hyper-realistic 8k render, centered.";
        }

        // 4. Generate Image
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-image-preview',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                imageConfig: {
                    aspectRatio: "16:9",
                    imageSize: "2K" // requesting high quality
                }
            },
        });

        // 5. Extract Image
        // The response structure for images in the new SDK:
        // response.candidates[0].content.parts[0].inlineData.data
        const base64Data = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        
        if (base64Data) {
            setImages(prev => ({ ...prev, [version]: `data:image/png;base64,${base64Data}` }));
        } else {
            throw new Error("No image data returned.");
        }

    } catch (err: any) {
        console.error("Image Generation Error:", err);
        setError(err.message || "Error generando el logo. Verifica tu API Key.");
        // If entity not found (API key issue), allow retry logic (resetting is implied by user action)
    } finally {
        setLoadingMap(prev => ({ ...prev, [version]: false }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-[#0c0c0e] rounded-sm shadow-2xl border border-yellow-600/30 w-full max-w-5xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#121214]">
            <div className="flex items-center gap-4">
                <div className="p-2 bg-yellow-600/20 rounded-sm border border-yellow-600/20">
                    <BrandingIcon className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                    <h2 className="text-2xl font-serif font-bold text-gray-100 tracking-wide">GLOBAL <span className="text-yellow-500">LEGAL INTELLIGENCE</span></h2>
                    <p className="text-xs text-gray-500 font-mono uppercase tracking-[0.2em]">Generador de Identidad Corporativa Premium</p>
                </div>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        {/* Content */}
        <div className="p-8 flex-1 overflow-y-auto">
            {error && (
                <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 text-red-200 text-sm rounded-sm">
                    ⚠️ {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Option 1: Black */}
                <div className="flex flex-col gap-4">
                    <div className="aspect-video bg-[#09090b] border border-white/10 rounded-sm overflow-hidden relative group">
                        {images.black ? (
                            <img src={images.black} alt="Black Edition Logo" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-gray-700">
                                {loadingMap.black ? (
                                    <div className="w-8 h-8 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <span className="text-xs uppercase tracking-widest font-serif">Vista Previa</span>
                                )}
                            </div>
                        )}
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900"></div>
                    </div>
                    <div className="text-center">
                        <h3 className="text-lg font-serif text-gray-200">Midnight Intelligence</h3>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3">Fondo Grafito • Balanza/Cerebro 3D</p>
                        <button 
                            onClick={() => generateLogo('black')}
                            disabled={loadingMap.black}
                            className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-yellow-600/50 text-gray-300 hover:text-yellow-500 text-xs font-bold uppercase tracking-widest transition-all"
                        >
                            {loadingMap.black ? 'Renderizando...' : 'Generar Versión'}
                        </button>
                    </div>
                </div>

                {/* Option 2: Gold */}
                <div className="flex flex-col gap-4">
                    <div className="aspect-video bg-[#1a1500] border border-yellow-900/30 rounded-sm overflow-hidden relative group">
                        {images.gold ? (
                            <img src={images.gold} alt="Gold Edition Logo" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-yellow-900/40">
                                {loadingMap.gold ? (
                                    <div className="w-8 h-8 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <span className="text-xs uppercase tracking-widest font-serif">Vista Previa</span>
                                )}
                            </div>
                        )}
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-800 via-yellow-500 to-yellow-800"></div>
                    </div>
                    <div className="text-center">
                        <h3 className="text-lg font-serif text-yellow-500">Global Gold</h3>
                        <p className="text-[10px] text-yellow-700/60 uppercase tracking-wider mb-3">Monocromático • Globo 3D Estilizado</p>
                        <button 
                            onClick={() => generateLogo('gold')}
                            disabled={loadingMap.gold}
                            className="w-full py-2 bg-yellow-900/10 hover:bg-yellow-900/20 border border-yellow-700/30 hover:border-yellow-500 text-yellow-600 hover:text-yellow-400 text-xs font-bold uppercase tracking-widest transition-all"
                        >
                            {loadingMap.gold ? 'Renderizando...' : 'Generar Versión'}
                        </button>
                    </div>
                </div>

                {/* Option 3: White */}
                <div className="flex flex-col gap-4">
                    <div className="aspect-video bg-[#e5e5e5] border border-white/20 rounded-sm overflow-hidden relative group">
                        {images.white ? (
                            <img src={images.white} alt="White Edition Logo" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                                {loadingMap.white ? (
                                    <div className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <span className="text-xs uppercase tracking-widest font-serif">Vista Previa</span>
                                )}
                            </div>
                        )}
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-gray-200 via-white to-gray-200"></div>
                    </div>
                    <div className="text-center">
                        <h3 className="text-lg font-serif text-gray-300">Platinum Elite</h3>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3">Mármol Blanco • Monograma 'GLI'</p>
                        <button 
                            onClick={() => generateLogo('white')}
                            disabled={loadingMap.white}
                            className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 text-gray-300 hover:text-white text-xs font-bold uppercase tracking-widest transition-all"
                        >
                            {loadingMap.white ? 'Renderizando...' : 'Generar Versión'}
                        </button>
                    </div>
                </div>

            </div>
            
            <div className="mt-12 p-6 bg-white/5 border border-white/5 rounded-sm">
                <h4 className="text-sm font-serif text-gray-300 mb-2">Nota Técnica de Generación</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                    Estas imágenes son generadas en tiempo real utilizando el modelo <strong>Gemini 3 Pro Image Preview</strong>. 
                    El sistema aplica prompts de ingeniería inversa para simular iluminación de estudio, texturas PBR (Physically Based Rendering) y profundidad de campo 3D, alineados con la identidad visual de "Global Legal Intelligence".
                    Las imágenes se generan en resolución optimizada (2K) para visualización web.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};