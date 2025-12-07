
import React, { useState } from 'react';
import { Message as MessageType, Role } from '../types';
import { UserIcon } from './UserIcon';
import { BotIcon } from './BotIcon';
import { CopyIcon } from './CopyIcon';
import { CheckIcon } from './CheckIcon';
import { DownloadIcon } from './DownloadIcon';
import { WordIcon } from './WordIcon';
import { SuccessMeter } from './SuccessMeter';

// Let TypeScript know that 'marked' and 'html2pdf' are available on the global window object
declare const marked: any;
declare const html2pdf: any;

interface MessageProps {
  message: MessageType;
}

interface OddsData {
    plaintiff: number;
    defendant: number;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  const [isCopied, setIsCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Extract Odds data if present and clean content
  const extractOdds = (content: string): { cleanContent: string, odds: OddsData | null } => {
    const oddsRegex = /\|\|ODDS:PLAINTIFF=(\d+)\|DEFENDANT=(\d+)\|\|/;
    const match = content.match(oddsRegex);
    
    if (match) {
        return {
            cleanContent: content.replace(oddsRegex, '').trim(),
            odds: {
                plaintiff: parseInt(match[1], 10),
                defendant: parseInt(match[2], 10)
            }
        };
    }
    return { cleanContent: content, odds: null };
  };

  const { cleanContent, odds } = isUser ? { cleanContent: message.content, odds: null } : extractOdds(message.content);

  // Use marked to parse markdown content for model's messages
  const createMarkup = (content: string) => {
    // For user messages, just escape HTML to prevent injection
    if (isUser) {
        const div = document.createElement('div');
        div.innerText = content;
        return { __html: div.innerHTML.replace(/\n/g, '<br />') };
    }
     // For model messages, parse Markdown
    const dirtyHtml = marked.parse(content);
    // Basic sanitization could be added here if needed, but marked has some built-in.
    return { __html: dirtyHtml };
  };

  const handleCopy = () => {
    if (isCopied) return;
    navigator.clipboard.writeText(cleanContent)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000); // Reset icon after 2 seconds
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
      });
  };

  // Determine if the message is valuable content suitable for download (Legal Doc, Analysis or Strategy)
  const isDownloadable = (content: string): boolean => {
    if (!content || content.length < 50) return false;
    const upper = content.toUpperCase();
    
    const indicators = [
      // Formal Court Documents
      "SUMA:", "S. J. L.", "S.J.L.", "EN LO PRINCIPAL", 
      "C. JUEZ", "EXPEDIENTE", "VS.", "V S .", 
      "AL JUZGADO", "SUPLICO AL JUZGADO", 
      "IN THE COURT", "JUDICIAL DISTRICT", "CIVIL ACTION", "COMPLAINT", "ANSWER TO COMPLAINT", "JURY TRIAL DEMANDED",
      // Analysis & Strategy Headers
      "ANÁLISIS DEL CASO", "CASE ANALYSIS",
      "ESTRATEGIA LEGAL", "LEGAL STRATEGY",
      "DICTAMEN", "VERDICT", "PRONÓSTICO",
      "EVALUACIÓN PERICIAL", "HOJA DE RUTA",
      "SOLICITUD DE OPINIÓN LEGAL", "CONSULTA JURÍDICA"
    ];

    return indicators.some(indicator => upper.includes(indicator));
  };

  const showDownloadButton = !isUser && isDownloadable(cleanContent);

  const handleDownloadPDF = () => {
    if (isDownloading || !cleanContent) return;
    setIsDownloading(true);

    // Prepare content for PDF
    // We want a formal legal look (Times New Roman, Black Text, White Background)
    const contentHtml = marked.parse(cleanContent);
    
    // Create a temporary container to style the PDF output
    const element = document.createElement('div');
    
    // FIX: Append to body and ensure dimensions so html2canvas can render it.
    element.style.position = 'absolute';
    element.style.left = '-9999px';
    element.style.top = '0';
    element.style.width = '800px'; // Standard width for better PDF wrapping
    
    element.innerHTML = `
      <div style="font-family: 'Times New Roman', serif; color: #000; background: #fff; padding: 40px; line-height: 1.5; font-size: 12pt;">
        ${contentHtml}
        <div style="margin-top: 50px; text-align: center; font-size: 10pt; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
          Generado por Inteligencia Artificial - JusticeBot
        </div>
      </div>
    `;

    document.body.appendChild(element);

    // Config options for html2pdf
    const opt = {
      margin:       0.5,
      filename:     'JusticeBot_Analisis_Estrategia.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    // Execute generation
    html2pdf().from(element).set(opt).save()
        .then(() => {
            document.body.removeChild(element);
            setIsDownloading(false);
        })
        .catch((err: any) => {
            console.error("PDF Generation Error:", err);
            if(document.body.contains(element)) {
                document.body.removeChild(element);
            }
            setIsDownloading(false);
        });
  };

  const handleDownloadWord = () => {
    if (!cleanContent) return;

    const contentHtml = marked.parse(cleanContent);
    
    // Create a complete HTML document with Word-specific namespaces and styles
    const preHtml = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Documento Legal</title>
        <style>
          body { font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.5; color: #000000; background-color: #ffffff; }
          p { margin-bottom: 12pt; }
          h1, h2, h3, h4, h5, h6 { margin-top: 12pt; margin-bottom: 6pt; }
          ul, ol { margin-bottom: 12pt; }
        </style>
      </head>
      <body>
    `;
    const postHtml = "</body></html>";
    
    const html = preHtml + contentHtml + postHtml;

    const blob = new Blob(['\ufeff', html], {
        type: 'application/msword'
    });
    
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'JusticeBot_Analisis_Estrategia.doc'; // .doc works best for HTML-to-Word interoperability
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Format timestamp
  const timeString = message.timestamp 
    ? new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    : '';

  return (
    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} gap-1`}>
        <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'justify-start'} w-full`}>
        {!isUser && (
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center border-2 border-blue-400">
            <BotIcon className="w-6 h-6 text-blue-300" />
            </div>
        )}
        <div className="relative group max-w-xl w-full">
            <div
                className={`px-5 py-3 rounded-2xl shadow-md prose prose-invert prose-p:my-2 prose-li:my-1 ${
                isUser
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-gray-700 text-gray-200 rounded-bl-none'
                }`}
            >
                <div dangerouslySetInnerHTML={createMarkup(cleanContent)} />
                
                {!isUser && odds && (
                    <SuccessMeter plaintiffScore={odds.plaintiff} defendantScore={odds.defendant} />
                )}
            </div>
            {!isUser && cleanContent && (
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-all focus-within:opacity-100">
                    {showDownloadButton && (
                        <>
                        <button
                            onClick={handleDownloadWord}
                            className="p-1.5 rounded-md bg-gray-800/80 text-blue-300 hover:text-blue-100 hover:bg-blue-900/50 transition-all"
                            aria-label="Descargar en Word"
                            title="Descargar en Word"
                        >
                            <WordIcon className="w-4 h-4" />
                        </button>
                        <button
                            onClick={handleDownloadPDF}
                            className="p-1.5 rounded-md bg-gray-800/80 text-gray-400 hover:text-white hover:bg-gray-600 transition-all"
                            aria-label="Descargar en PDF"
                            title="Descargar en PDF"
                            disabled={isDownloading}
                        >
                            {isDownloading ? (
                                <div className="w-4 h-4 border-2 border-t-transparent border-blue-400 rounded-full animate-spin"></div>
                            ) : (
                                <DownloadIcon className="w-4 h-4" />
                            )}
                        </button>
                        </>
                    )}
                    <button
                        onClick={handleCopy}
                        className="p-1.5 rounded-md bg-gray-800/80 text-gray-400 hover:text-white hover:bg-gray-600 transition-all"
                        aria-label={isCopied ? "Copiado" : "Copiar texto"}
                        title={isCopied ? "Copiado" : "Copiar texto"}
                    >
                        {isCopied ? (
                            <CheckIcon className="w-4 h-4 text-green-400" />
                        ) : (
                            <CopyIcon className="w-4 h-4" />
                        )}
                    </button>
                </div>
            )}
        </div>
        {isUser && (
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center border-2 border-gray-600">
            <UserIcon className="w-6 h-6 text-gray-300" />
            </div>
        )}
        </div>
        {timeString && (
            <span className={`text-xs text-gray-500 px-14 ${isUser ? 'text-right' : 'text-left'}`}>
                {timeString}
            </span>
        )}
    </div>
  );
};
