
import React from 'react';
import { Branch } from './BranchSelector';

interface QuickStartPromptsProps {
  onPromptClick: (prompt: string) => void;
  branch: Branch;
}

const usPrompts = [
    { title: "Defective Product", prompt: "I bought a laptop that stopped working after a week. What are my rights under consumer law?" },
    { title: "Inheritance & Probate", prompt: "My relative passed away without a will. How does the probate process work and who inherits?" },
    { title: "Unpaid Royalties", prompt: "I am a writer and my publisher has not paid me royalties for the last quarter. What should I do?" },
    { title: "Account Suspension", prompt: "My online store account was suspended without a clear reason and I cannot access my funds. What are my options?" },
];

const clPrompts = [
    { title: "Problema con Compra", prompt: "Compré un celular que falló a la semana. ¿Qué dice la ley del consumidor en Chile sobre la garantía?" },
    { title: "Contrato de Arriendo", prompt: "Mi arrendador no quiere devolverme la garantía al terminar el contrato, a pesar de que entregué el depto en buen estado. ¿Qué puedo hacer?" },
    { title: "Pensión de Alimentos", prompt: "El padre de mi hijo no ha pagado la pensión de alimentos en los últimos 3 meses. ¿Cómo puedo exigir el pago?" },
    { title: "Herencia sin Testamento", prompt: "Mi padre falleció y no dejó testamento. ¿Cómo se hace la Posesión Efectiva y cómo se reparten los bienes?" },
];

const mxPrompts = [
    { title: "Queja ante PROFECO", prompt: "Compré un electrodoméstico que no funciona y la tienda no quiere hacer válida la garantía. ¿Cómo me puede ayudar la PROFECO?" },
    { title: "Sucesión Intestamentaria", prompt: "Mi familiar murió sin dejar testamento. ¿Qué pasos debo seguir para iniciar el Juicio Sucesorio?" },
    { title: "Pensión Alimenticia", prompt: "Mi ex-pareja no está cumpliendo con el pago de la pensión alimenticia de nuestros hijos. ¿Qué procedimiento legal debo seguir?" },
    { title: "Fraude Bancario", prompt: "Aparecieron cargos no reconocidos en mi tarjeta de crédito y el banco no me da una solución. ¿Qué hago?" },
];

const esPrompts = [
    { title: "Producto Defectuoso", prompt: "He comprado un móvil online que ha dejado de funcionar en el primer mes. ¿Qué derechos tengo según la ley de garantías?" },
    { title: "Problema con Alquiler", prompt: "El casero no me devuelve la fianza de mi alquiler alegando desperfectos que no existen. ¿Cómo puedo reclamarla?" },
    { title: "Impuesto de Sucesiones", prompt: "He heredado una propiedad de un familiar. ¿Cuánto tiempo tengo para pagar el Impuesto de Sucesiones y qué trámites debo hacer?" },
    { title: "Reclamación a Aerolínea", prompt: "Mi vuelo fue cancelado con menos de 24 horas de antelación y la aerolínea no me ofrece alternativas. ¿Tengo derecho a una compensación?" },
];

const immigrationPrompts = [
    { title: "Asilo Político en EE.UU.", prompt: "Estoy en la frontera y quiero pedir asilo por persecución política. ¿Cuáles son los pasos exactos y qué es el 'Miedo Creíble'?" },
    { title: "Visa Nómada Digital España", prompt: "Trabajo remoto para una empresa de EE.UU. y quiero vivir en España. ¿Qué requisitos financieros necesito para la Visa de Nómada Digital?" },
    { title: "Residencia en Canadá", prompt: "Soy ingeniero de sistemas y quiero emigrar a Canadá con mi familia. ¿Cómo funciona el Express Entry?" },
    { title: "Ciudadanía Italiana", prompt: "Mi abuelo era italiano. ¿Tengo derecho a la ciudadanía por 'Iure Sanguinis' y qué documentos necesito?" },
];


export const QuickStartPrompts: React.FC<QuickStartPromptsProps> = ({ onPromptClick, branch }) => {
    const getPrompts = () => {
        switch(branch) {
            case 'USA': return usPrompts;
            case 'Chile': return clPrompts;
            case 'Mexico': return mxPrompts;
            case 'Spain': return esPrompts;
            case 'Immigration': return immigrationPrompts;
            default: return [];
        }
    }
    const prompts = getPrompts();

    return (
        <div className="text-center p-4">
            <h2 className="text-xl font-semibold text-gray-300 mb-4">
                ¿Cómo puedo ayudarte hoy?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                {prompts.map((p) => (
                    <button
                        key={p.title}
                        onClick={() => onPromptClick(p.prompt)}
                        className="p-4 bg-gray-700/80 hover:bg-gray-700 rounded-lg text-left transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500"
                    >
                        <p className="font-semibold text-gray-200">{p.title}</p>
                        <p className="text-sm text-gray-400 mt-1">{p.prompt}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};
