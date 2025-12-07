
import React, { useState, useEffect, useRef } from 'react';
import { Message, Role } from './types';
import { ChatWindow } from './components/ChatWindow';
import { ChatInput } from './components/ChatInput';
import { Branch, BranchSelector } from './components/BranchSelector';
import { createChatSession } from './services/geminiService';
import type { Chat } from '@google/genai';
import { NewChatIcon } from './components/NewChatIcon';
import { BrandingIcon } from './components/BrandingIcon';
import { BrandingModal } from './components/BrandingModal';
import { CreditProvider } from './contexts/CreditContext';
import { CreditCounter } from './components/CreditCounter';
import { CreditPurchaseModal } from './components/CreditPurchaseModal';

// Helper function to convert file to a Part object for Gemini
const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error("Failed to read file as data URL."));
            }
        };
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
    });

    return {
        inlineData: {
            data: await base64EncodedDataPromise,
            mimeType: file.type,
        },
    };
};

function AppContent() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [branch, setBranch] = useState<Branch>('USA');
  const [isBrandingModalOpen, setIsBrandingModalOpen] = useState(false);
  const [isCreditStoreOpen, setIsCreditStoreOpen] = useState(false);
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    // Initialize chat session on first load or when branch changes
    chatRef.current = createChatSession(branch);
    setMessages([]); // Clear messages when switching branches
  }, [branch]);

  const handleNewCase = () => {
    setMessages([]);
    chatRef.current = createChatSession(branch);
  };

  const handleSendMessage = async (input: string, file?: File | null) => {
    if ((!input.trim() && !file) || isLoading) return;

    const userMessageContent = file ? `${input}\n\n[File attached: ${file.name}]` : input;
    const userMessage: Message = { role: Role.USER, content: userMessageContent };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
        if (!chatRef.current) {
            throw new Error("Chat session not initialized.");
        }

        const parts: any[] = [];
        if (input) {
            parts.push({ text: input });
        }
        if (file) {
            const filePart = await fileToGenerativePart(file);
            parts.push(filePart);
        }

        if (parts.length === 0) {
            setIsLoading(false);
            return;
        }

        const stream = await chatRef.current.sendMessageStream({ message: parts });

        let modelResponse = '';
        // Add a placeholder for the model's message
        setMessages((prev) => [...prev, { role: Role.MODEL, content: '' }]);

        for await (const chunk of stream) {
            modelResponse += chunk.text;
            // Update the last message in the array with the new chunk
            setMessages((prev) => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].content = modelResponse;
                return newMessages;
            });
        }

    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = {
        role: Role.MODEL,
        content: "Sorry, I encountered an error. Please try again."
      };
      // Replace the placeholder or add an error message
      setMessages((prev) => {
          const lastMessage = prev[prev.length - 1];
          if(lastMessage.role === Role.MODEL && lastMessage.content === '') {
              const newMessages = [...prev];
              newMessages[newMessages.length - 1] = errorMessage;
              return newMessages;
          }
          return [...prev, errorMessage];
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleBranchChange = (newBranch: Branch) => {
    setBranch(newBranch);
  }

  return (
    <div className="bg-[#09090b] text-gray-100 min-h-screen flex flex-col font-sans selection:bg-yellow-900 selection:text-white">
      {/* High-End Corporate Header */}
      <header className="py-4 px-8 bg-[#0c0c0e] border-b border-white/5 shadow-2xl relative z-20">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-700/40 to-transparent"></div>
        
        <div className="container mx-auto flex items-center justify-between">
            {/* Logo Section */}
            <div className="flex flex-col">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-600 to-yellow-800 rounded-sm flex items-center justify-center shadow-lg border border-yellow-500/20">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-xl md:text-2xl font-serif font-bold tracking-widest text-gray-100">
                            GLOBAL LEGAL <span className="text-yellow-600">INTELLIGENCE</span>
                        </h1>
                        <p className="text-[10px] uppercase tracking-[0.1em] text-gray-500 font-semibold mt-0.5">
                            Tu estudio jurídico completo en un solo bot
                        </p>
                    </div>
                </div>
            </div>

            {/* Actions Section */}
            <div className="flex items-center gap-6">
                <BranchSelector currentBranch={branch} onBranchChange={handleBranchChange} />
                
                <div className="h-8 w-[1px] bg-gray-800 hidden md:block"></div>
                
                {/* Credit Counter */}
                <CreditCounter onOpenStore={() => setIsCreditStoreOpen(true)} />

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setIsBrandingModalOpen(true)}
                        className="group flex items-center gap-2 px-3 py-2 bg-transparent hover:bg-yellow-900/10 border border-white/10 hover:border-yellow-600/50 rounded-sm transition-all duration-300"
                        title="Brand Studio"
                    >
                        <BrandingIcon className="w-4 h-4 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                        <span className="text-xs font-medium text-gray-400 group-hover:text-yellow-500 uppercase tracking-wider hidden sm:inline">Brand</span>
                    </button>

                    <button
                        onClick={handleNewCase}
                        className="group flex items-center gap-2 px-3 py-2 bg-transparent hover:bg-white/5 border border-white/10 hover:border-white/30 rounded-sm transition-all duration-300"
                        title="Iniciar Nuevo Caso"
                    >
                        <NewChatIcon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                        <span className="text-xs font-medium text-gray-400 group-hover:text-gray-200 uppercase tracking-wider hidden sm:inline">Nuevo</span>
                    </button>
                </div>
            </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col w-full mx-auto overflow-hidden relative">
        {/* Subtle Background Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-transparent to-[#09090b] pointer-events-none"></div>

        <div className="flex-1 flex flex-col w-full h-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 z-10">
            {messages.length > 0 && (
                <div className="flex-1 overflow-hidden flex flex-col bg-[#121214] border border-white/5 rounded-sm shadow-2xl relative mb-4">
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-900/20 to-transparent"></div>
                    <ChatWindow messages={messages} isLoading={isLoading} />
                </div>
            )}
            
            <ChatInput 
                onSendMessage={handleSendMessage} 
                isLoading={isLoading} 
                branch={branch} 
                hasMessages={messages.length > 0} 
            />
        </div>
      </main>

      <footer className="py-4 text-center border-t border-white/5 bg-[#0c0c0e]">
        <p className="text-[10px] uppercase tracking-widest text-gray-600 font-medium">
            Confidential & Privileged Information • Global Legal Intelligence © {new Date().getFullYear()}
        </p>
      </footer>

      <BrandingModal 
        isOpen={isBrandingModalOpen} 
        onClose={() => setIsBrandingModalOpen(false)} 
      />

      <CreditPurchaseModal 
        isOpen={isCreditStoreOpen} 
        onClose={() => setIsCreditStoreOpen(false)} 
      />
    </div>
  );
}

function App() {
    return (
        <CreditProvider>
            <AppContent />
        </CreditProvider>
    );
}

export default App;
