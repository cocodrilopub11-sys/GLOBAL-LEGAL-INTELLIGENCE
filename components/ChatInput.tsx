
import React, { useState, KeyboardEvent, useRef } from 'react';
import { Branch } from './BranchSelector';
import { useCredits } from '../contexts/CreditContext';
import { PaperclipIcon } from './PaperclipIcon';
import { SparklesIcon } from './SparklesIcon';
import { DocumentIcon } from './DocumentIcon';
import { SpellbookIcon } from './SpellbookIcon';
import { AnalyticsIcon } from './AnalyticsIcon';
import { HarveyIcon } from './HarveyIcon';
import { DiligenIcon } from './DiligenIcon';
import { LexisIcon } from './LexisIcon';
import { WillIcon } from './WillIcon';
import { VerdictIcon } from './VerdictIcon';
import { ScaleIcon } from './ScaleIcon';
import { InheritanceIcon } from './InheritanceIcon';
import { HumanRightsIcon } from './HumanRightsIcon';
import { BreakerIcon } from './BreakerIcon';
import { SimpleIcon } from './SimpleIcon';
import { PrivacyIcon } from './PrivacyIcon';
import { ComplianceIcon } from './ComplianceIcon';
import { EmploymentIcon } from './EmploymentIcon';
import { MergersIcon } from './MergersIcon';
import { CriminalIcon } from './CriminalIcon';
import { TaxIcon } from './TaxIcon';
import { CorporateIcon } from './CorporateIcon';
import { HarveyModal } from './HarveyModal';
import { LexisModal } from './LexisModal';
import { SpellbookModal } from './SpellbookModal';
import { DiligenModal } from './DiligenModal';
import { BreakerModal } from './BreakerModal';
import { SimpleModal } from './SimpleModal';
import { PrivacyModal } from './PrivacyModal';
import { ComplianceModal } from './ComplianceModal';
import { EmploymentModal } from './EmploymentModal';
import { MergersModal } from './MergersModal';
import { CriminalModal } from './CriminalModal';
import { TaxModal } from './TaxModal';
import { CorporateModal } from './CorporateModal';
import { LegalConsultationModal } from './LegalConsultationModal';

interface ChatInputProps {
  onSendMessage: (input: string, file?: File | null) => void;
  isLoading: boolean;
  branch: Branch;
  hasMessages: boolean;
}

// COST CONSTANTS
const COST_BASIC_MSG = 1;
const COST_CONSULTATION = 10;
const COST_DRAFT_DOC = 15;
const COST_SPECIAL_TOOL = 20; // Harvey, Diligen, Lexis, etc.
const COST_COMPLIANCE = 25;

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, branch, hasMessages }) => {
  const { deductCredits } = useCredits();

  // Helper to check credits before action
  const checkCredits = (cost: number, toolName: string): boolean => {
    const success = deductCredits(cost, toolName);
    if (!success) {
      alert(`⚠️ Saldo Insuficiente. Esta herramienta requiere ${cost} créditos.`);
    }
    return success;
  };

  // Simple mode state
  const [input, setInput] = useState('');

  // Common state
  const [category, setCategory] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [clientRole, setClientRole] = useState<'demandante' | 'demandado' | 'testador' | 'testadora' | 'heredero' | 'heredera' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Guided mode state
  const [isGuidedMode, setIsGuidedMode] = useState(false);
  const [involvedParties, setInvolvedParties] = useState('');
  const [summary, setSummary] = useState('');
  const [desiredOutcome, setDesiredOutcome] = useState('');

  // Modal State
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [isHarveyModalOpen, setIsHarveyModalOpen] = useState(false);
  const [isLexisModalOpen, setIsLexisModalOpen] = useState(false);
  const [isSpellbookModalOpen, setIsSpellbookModalOpen] = useState(false);
  const [isDiligenModalOpen, setIsDiligenModalOpen] = useState(false);
  const [isBreakerModalOpen, setIsBreakerModalOpen] = useState(false);
  const [isSimpleModalOpen, setIsSimpleModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [privacyModalMode, setPrivacyModalMode] = useState<'audit' | 'draft'>('audit');
  const [isComplianceModalOpen, setIsComplianceModalOpen] = useState(false);
  const [complianceModalMode, setComplianceModalMode] = useState<'risk' | 'investigation' | 'evaluation' | 'program' | 'matrix' | 'remediation'>('risk');
  const [isEmploymentModalOpen, setIsEmploymentModalOpen] = useState(false);
  const [employmentModalMode, setEmploymentModalMode] = useState<'conflict' | 'dismissal' | 'letter' | 'calc' | 'harassment' | 'contract' | 'audit' | 'investigation'>('conflict');
  const [isMergersModalOpen, setIsMergersModalOpen] = useState(false);
  const [mergersModalMode, setMergersModalMode] = useState<'dd_legal' | 'risk_analysis' | 'term_sheet' | 'spa' | 'apa' | 'matrix' | 'strategy' | 'summary'>('dd_legal');
  const [isCriminalModalOpen, setIsCriminalModalOpen] = useState(false);
  const [criminalModalMode, setCriminalModalMode] = useState<'analysis' | 'classification' | 'defense' | 'prosecution' | 'calculation' | 'litigation' | 'negotiation' | 'evidence'>('analysis');
  const [isTaxModalOpen, setIsTaxModalOpen] = useState(false);
  const [taxModalMode, setTaxModalMode] = useState<'analysis' | 'planning' | 'audit' | 'defense' | 'efficiency' | 'compliance'>('analysis');
  const [isCorporateModalOpen, setIsCorporateModalOpen] = useState(false);
  const [corporateModalMode, setCorporateModalMode] = useState<'incorporation' | 'governance' | 'minutes' | 'contracts' | 'shareholders' | 'audit' | 'policies' | 'restructuring'>('incorporation');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  const handleTriggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const getBranchName = () => {
    switch (branch) {
        case 'USA': return 'Estados Unidos (EE.UU.)';
        case 'Spain': return 'España';
        case 'Mexico': return 'México';
        case 'Chile': return 'Chile';
        case 'Immigration': return 'Derecho Internacional / Inmigración';
        default: return branch;
    }
  };

  const getRoleText = (role: string | null, currentBranch: Branch) => {
    if (!role) return '';
    if (currentBranch === 'Immigration') {
        return role === 'demandante' ? 'Solicitante/Migrante' : 'Patrocinador/Empleador';
    }
    switch (role) {
        case 'demandante': return currentBranch === 'USA' ? 'Plaintiff' : 'Demandante';
        case 'demandado': return currentBranch === 'USA' ? 'Defendant' : 'Demandado';
        case 'testador': return 'Testador';
        case 'testadora': return 'Testadora';
        case 'heredero': return 'Heredero';
        case 'heredera': return 'Heredera';
        default: return role;
    }
  };

  const handleSubmit = () => {
    if (isLoading) return;

    // Standard Chat Cost
    if (!checkCredits(COST_BASIC_MSG, 'Chat General')) return;

    // VALIDATION: Role is mandatory
    if (!clientRole) {
        const isImm = branch === 'Immigration';
        const msg = isImm 
            ? "⚠️ REQUERIDO: Por favor selecciona tu situación (Solicitante o Patrocinador) en los botones de arriba para continuar."
            : "⚠️ REQUERIDO: La IA no puede analizar el caso sin saber tu posición (Demandante, Heredero, etc.).";
        alert(msg);
        return;
    }

    const isGuidedSubmitValid = isGuidedMode && (summary.trim() || file);
    const isSimpleSubmitValid = !isGuidedMode && (input.trim() || file);
    if (!isGuidedSubmitValid && !isSimpleSubmitValid) {
        return;
    }

    let fullMessage = '';

    if (clientRole) {
        const roleText = getRoleText(clientRole, branch);
        fullMessage += `**Mi Rol:** ${roleText}\n\n`;
    }

    if (category) {
        fullMessage += `Categoría del Problema: ${category}\n\n`;
    }

    if (isGuidedMode) {
      if (involvedParties.trim()) {
        fullMessage += `**Personas/Entidades Involucradas:**\n${involvedParties}\n\n`;
      }
      fullMessage += `**Resumen de lo Sucedido:**\n${summary}\n\n`;
      if (desiredOutcome.trim()) {
        fullMessage += `**Resultado Deseado:**\n${desiredOutcome}`;
      }
    } else {
      fullMessage += input;
    }
    
    onSendMessage(fullMessage.trim(), file);

    // Reset text inputs but KEEP THE ROLE selected for better UX in conversation
    setInput('');
    setCategory('');
    setFile(null);
    // Note: We do NOT reset clientRole here so it persists for the next message
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
    setInvolvedParties('');
    setSummary('');
    setDesiredOutcome('');
  };

  const handleDraftDocument = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Redacción Escrito')) return;

    const branchName = getBranchName();
    let prompt = "";
    if (branch === 'Immigration') {
        prompt = `Por favor, redacta el **formulario, carta de presentación o declaración jurada COMPLETA** necesaria para este trámite migratorio en el contexto de ${branchName}. \n\n**Instrucciones Críticas:**\n1. Identifica el formulario oficial correcto (ej: I-589, EX-00, IMM 5710).\n2. Usa un formato formal y estructurado.\n3. Deja **espacios claros (placeholders)** entre corchetes para datos personales.\n4. Cita las secciones de ley aplicables en la carta de motivos.`;
    } else {
        prompt = `Por favor, redacta el **escrito legal formal COMPLETO** (Demanda, Contestación, Carta Documento, etc.) válido EXCLUSIVAMENTE para la jurisdicción de **${branchName}**, basado en la estrategia anterior y listo para copiar y pegar. \n\n**Instrucciones Críticas:**\n1. Incluye todos los códigos legales, artículos y jurisprudencia local de ${branchName}.\n2. Usa un formato legal riguroso (Encabezado, Hechos, Derecho, Petitorio).\n3. Deja **espacios claros (placeholders)** entre corchetes para cualquier dato personal que no tengas (ej: [NOMBRE COMPLETO], [DIRECCIÓN], [RUT/DNI]).\n4. Asegúrate de que el lenguaje sea extremadamente formal y autoritario.`;
    }
    onSendMessage(prompt);
  };

  const handleLegalConsultation = () => {
    if (isLoading) return;
    if (!checkCredits(COST_CONSULTATION, 'Consulta Jurídica')) return;

    // Validate Role
    if (!clientRole) {
        const isImm = branch === 'Immigration';
        const msg = isImm 
            ? "⚠️ REQUERIDO: Por favor selecciona tu situación en los botones de arriba para continuar."
            : "⚠️ REQUERIDO: La IA no puede analizar el caso sin saber tu posición (Demandante, Demandado, Heredero, etc.). Por favor selecciona una opción arriba.";
        alert(msg);
        return;
    }
    
    setIsLegalModalOpen(true);
  };

  const handleLegalSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let fullMessage = "";
    if (clientRole) {
        const roleText = getRoleText(clientRole, branch);
        fullMessage += `**Mi Rol:** ${roleText}\n\n`;
    }
    
    fullMessage += `**SOLICITUD DE OPINIÓN LEGAL / CONSULTA JURÍDICA (${branchName})**\n\n`;
    
    if (modalFile) {
        fullMessage += `**DOCUMENTO ADJUNTO:** "${modalFile.name}"\n`;
    }
    
    if (modalContext.trim()) {
        fullMessage += `**HECHOS / PREGUNTA:**\n"${modalContext}"\n\n`;
    }

    fullMessage += `\n**Instrucciones al Abogado IA:**\nPor favor, proporciona un análisis jurídico detallado de esta situación bajo la legislación de **${branchName}**. Incluye:\n1. **Marco Legal:** Cita las leyes, artículos y códigos específicos aplicables en ${branchName}.\n2. **Análisis de Derechos y Obligaciones:** ¿Quién tiene la razón legalmente?\n3. **Opciones Estratégicas:** ¿Qué vías legales existen (demanda, negociación, denuncia)?\n4. **Recomendación:** ¿Cuál es el mejor curso de acción inmediato?`;

    onSendMessage(fullMessage, modalFile);
  };

  const handleInheritanceInquiry = () => {
    if (isLoading) return;
    if (!checkCredits(COST_CONSULTATION, 'Consulta Herencia')) return;

    // 1. Validar Rol
    if (!clientRole) {
        const isImm = branch === 'Immigration';
        const msg = isImm 
            ? "⚠️ REQUERIDO: Por favor selecciona tu situación en los botones de arriba."
            : "⚠️ REQUERIDO: Por favor selecciona tu rol (ej: Heredero, Testador, Viuda) antes de consultar.";
        alert(msg);
        return;
    }

    // 2. Validar Contenido (Texto o Archivo)
    const content = isGuidedMode ? summary : input;
    
    if (!content.trim() && !file) {
        alert("⚠️ INFORMACIÓN REQUERIDA: Para realizar una Consulta de Herencia, por favor escribe los detalles del caso (quién falleció, parentesco, bienes) en el cuadro de texto o adjunta un documento, y luego presiona este botón nuevamente.");
        return;
    }

    const branchName = getBranchName();
    let fullMessage = "";
    if (clientRole) {
        const roleText = getRoleText(clientRole, branch);
        fullMessage += `**Mi Rol:** ${roleText}\n\n`;
    }

    // Contexto Dinámico de Herencia según Sucursal
    let inheritanceContext = "";
    let procedureName = "";
    
    switch (branch) {
        case 'USA':
            inheritanceContext = "Probate Code (UPC), Trusts & Estates, State Intestacy Laws";
            procedureName = "Probate Process, Small Estate Affidavit, o Trust Administration";
            break;
        case 'Chile':
            inheritanceContext = "Código Civil (Libro III), Ley de Impuesto a la Herencia, Posesión Efectiva";
            procedureName = "Posesión Efectiva (Registro Civil o Judicial) y Pago de Impuestos";
            break;
        case 'Mexico':
            inheritanceContext = "Código Civil Federal/Estatal (Sucesiones), Código de Procedimientos Civiles";
            procedureName = "Juicio Sucesorio Intestamentario o Testamentario (ante Juez o Notario)";
            break;
        case 'Spain':
            inheritanceContext = "Código Civil Español (y Derechos Forales si aplica), Ley del Impuesto de Sucesiones";
            procedureName = "Declaración de Herederos, Aceptación de Herencia y Liquidación de Impuestos";
            break;
        default:
            inheritanceContext = `Leyes de Sucesión de ${branchName}`;
            procedureName = "Trámites sucesorios locales";
    }

    // 3. Construir el Prompt Especializado (Protocolo Herencia Master)
    fullMessage += `**ACTIVAR PROTOCOLO 'HERENCIA MASTER' (CONSULTA SUCESORIA - ${branchName})**\n\n`;
    fullMessage += `**Hechos / Situación descrita por el usuario:**\n"${content}"\n\n`;
    fullMessage += `Por favor, analiza este caso bajo las normas específicas de **${inheritanceContext}** aplicables en la jurisdicción de **${branchName}**. ignora leyes de otros países.\n`;
    fullMessage += `1. **Diagnóstico Legal:** ¿Es una Sucesión Testada o Intestada? ¿Cuál es el orden de sucesión aplicable en ${branchName}?\n`;
    fullMessage += "2. **Cálculo de Derechos:** Distribución estimada de bienes (Legítimas, Libre Disposición, Cuota Viudal, Elective Share, Community Property, etc. según corresponda a la ley local).\n";
    fullMessage += `3. **Hoja de Ruta del Trámite:** Explica en detalle el procedimiento de **${procedureName}**.\n`;
    fullMessage += "4. **Estrategia:** Recomendaciones para proteger el patrimonio o agilizar el proceso.";

    onSendMessage(fullMessage, file);
    
    // 4. Limpiar inputs
    setInput('');
    setCategory('');
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setInvolvedParties('');
    setSummary('');
    setDesiredOutcome('');
  };

  const handleDraftWill = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Redacción Testamento')) return;
    
    const userInstructions = isGuidedMode ? summary : input.trim();
    
    if (!userInstructions && !file) {
        alert("⚠️ INFORMACIÓN REQUERIDA: Para redactar el testamento, por favor escribe en el cuadro de texto tus instrucciones (quiénes son tus herederos, qué bienes deseas repartir, etc.) y luego presiona este botón nuevamente.");
        return;
    }

    const branchName = getBranchName();
    let roleInfo = "";
    if (clientRole) {
         const roleText = getRoleText(clientRole, branch);
         roleInfo = `ROL DEL USUARIO: ${roleText}.`;
    }
    
    let willType = "Testamento Solemne";
    if (branch === 'USA') willType = "Last Will and Testament (or Living Trust if better)";

    const prompt = `**ACTIVAR PROTOCOLO DE SUCESIÓN (Redacción de ${willType} - ${branchName})**\n\n${roleInfo}\n**VOLUNTAD DEL TESTADOR (Instrucciones del Usuario):**\n"${userInstructions || "Ver archivo adjunto"}"\n\nPor favor, redacta el **Documento Sucesorio Legal** transformando estas instrucciones simples en un instrumento jurídico válido para la jurisdicción de **${branchName}**. \n\n1. **Fidelidad:** Respeta estrictamente la voluntad expresada arriba.\n2. **Cumplimiento Normativo:** Adecúa los deseos a las leyes de asignaciones forzosas (Civil Law) o libertad de disposición (Common Law) vigentes en ${branchName}.\n3. **Estructura Formal:** Incluye cláusulas de rigor (revocación, individualización, firma, testigos, albacea/executor).`;
    
    onSendMessage(prompt, file);
    setInput('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setFile(null);
    setSummary('');
  };

  const handleSpellbookMode = () => {
      if (isLoading) return;
      if (!checkCredits(COST_SPECIAL_TOOL, 'Spellbook (Contratos)')) return;
      setIsSpellbookModalOpen(true);
  };

  const handleSpellbookSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = `**ACTIVAR MODO SPELLBOOK (Experto en Contratos - ${branchName})**\n\n`;

    if (modalFile) {
        prompt += `**DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" para su revisión.\n`;
    }

    if (modalContext.trim()) {
         prompt += `**INSTRUCCIONES / CLÁUSULA A REDACTAR:**\n"${modalContext}"\n\n`;
    }

    prompt += `Por favor, actúa como un abogado transaccional experto utilizando el protocolo Spellbook bajo las leyes de **${branchName}**.\n\n1. Si he adjuntado un contrato o texto: Realiza una **Revisión Exhaustiva**. Detecta ambigüedades, errores contextuales, riesgos legales ocultos y cláusulas faltantes según el estándar industrial de ${branchName}.\n2. Si necesito redactar: Genera un contrato robusto o una cláusula específica 'a medida', diseñada para blindar mi posición (según mi rol seleccionado).\n3. Usa un lenguaje técnico preciso y sugiere mejoras de redacción inmediata.`;

    onSendMessage(prompt, modalFile);
  };

  const handleAnalyticsMode = () => {
      if (isLoading) return;
      if (!checkCredits(COST_SPECIAL_TOOL, 'Analytics')) return;

      const branchName = getBranchName();
      const prompt = `**ACTIVAR MODO JUSTICEBOT ANALYTICS (Inteligencia de Litigios - ${branchName})**\n\nPor favor, genera un **Informe de Inteligencia de Litigios** basado en los datos del caso actual y el entorno judicial de **${branchName}**. Necesito inteligencia competitiva y predicciones tácticas.\n\nEstructura del Informe:\n1. **Perfil de Comportamiento Judicial:** Basado en la naturaleza del caso y la jurisdicción (${branchName}), ¿cuáles son las tendencias típicas de los jueces en estos asuntos?\n2. **Análisis de la Contraparte:** Si es una empresa/entidad conocida (o su tipo), predice su comportamiento.\n3. **Modelado de Resultados:** Predicción estadística de escenarios (Probabilidad de Acuerdo vs. Sentencia).\n4. **Recomendación Táctica basada en Datos:** ¿Qué movimiento maximiza el ROI legal?`;
      onSendMessage(prompt);
  };

  const handleHarveyMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Harvey (Investigación)')) return;
    setIsHarveyModalOpen(true);
  };

  const handleHarveySubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = `**ACTIVAR MODO HARVEY (Investigación Profunda - ${branchName})**\n\n`;
    
    if (modalFile) {
        prompt += `**DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" para su análisis.\n`;
    }
    
    if (modalContext.trim()) {
         prompt += `**INSTRUCCIONES ADICIONALES DEL USUARIO:**\n"${modalContext}"\n\n`;
    }
    
    prompt += `Por favor, ejecuta el protocolo de investigación avanzada 'Harvey'.\n\n1. **Resumen Ejecutivo:** Sintetiza el documento/consulta identificando los puntos clave, fechas críticas y riesgos.\n2. **Investigación de Precedentes:** Busca jurisprudencia específica, leyes o normativas aplicables a este caso en **${branchName}**.\n3. **Estrategia basada en Precedentes:** ¿Qué casos anteriores similares han tenido éxito en ${branchName} y por qué?`;
    
    onSendMessage(prompt, modalFile);
  };

  const handleDiligenMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Diligen (Data)')) return;
    setIsDiligenModalOpen(true);
  };

  const handleDiligenSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = `**ACTIVAR MODO DILIGEN (Extracción de Datos - ${branchName})**\n\n`;

    if (modalFile) {
        prompt += `**DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" para extracción de datos.\n`;
    }

    if (modalContext.trim()) {
         prompt += `**INSTRUCCIONES ADICIONALES:**\n"${modalContext}"\n\n`;
    }

    prompt += `Por favor, ejecuta el protocolo 'Diligen' para extraer fechas, montos y plazos.\n\n1. Analiza el documento buscando toda la información numérica y temporal crítica.\n2. Organízala en las categorías: Fechas, Montos, Plazos/Vencimientos.\n3. Sé extremadamente preciso con los datos extraídos.`;

    onSendMessage(prompt, modalFile);
  };

  const handleLexisMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Lexis+ (Validación)')) return;
    setIsLexisModalOpen(true);
  };

  const handleLexisSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = `**ACTIVAR MODO LEXIS+ (Validación e Investigación - ${branchName})**\n\n`;
    
    if (modalFile) {
        prompt += `**DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" para su análisis y validación (Shepardizing).\n`;
    }
    
    if (modalContext.trim()) {
         prompt += `**CONSULTA / CONTEXTO ADICIONAL:**\n"${modalContext}"\n\n`;
    }
    
    prompt += `Por favor, ejecuta el protocolo 'Lexis+' para validación y búsqueda conversacional.\n\n1. **Validación de Shepard (Simulada):** Verifica si los casos o leyes citados en el documento (o en la consulta) siguen siendo válidos en **${branchName}**. Indica si hay tratamiento negativo (revocado, distinguido) o positivo.\n2. **Búsqueda Conversacional:** Responde a mis dudas legales conectando múltiples fuentes de autoridad (Jurisprudencia + Doctrina + Ley de ${branchName}).\n3. **Claridad y Precisión:** Si redactas argumentos, asegúrate de que la cita sea impecable y el razonamiento jurídico sea cristalino.`;
    
    onSendMessage(prompt, modalFile);
  };

  const handleBreakerMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Clause Breaker')) return;
    setIsBreakerModalOpen(true);
  };

  const handleBreakerSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = `**ACTIVAR MODO CLAUSE BREAKER (Detección de Cláusulas Abusivas - ${branchName})**\n\n`;

    if (modalFile) {
        prompt += `**DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" para escaneo de abusos.\n`;
    }

    if (modalContext.trim()) {
         prompt += `**PUNTOS DE DOLOR ESPECÍFICOS:**\n"${modalContext}"\n\n`;
    }

    prompt += `Por favor, ejecuta el protocolo 'Clause Breaker' (Protección al Consumidor).\n\n1. Analiza el texto en busca de cláusulas abusivas, renuncias de derechos ilegales, penalidades desproporcionadas o letra chica peligrosa bajo la ley de **${branchName}**.\n2. Enumera cada hallazgo con: Texto Original -> Explicación del Riesgo -> Redacción Sugerida.\n3. Sé directo y protege al usuario.`;

    onSendMessage(prompt, modalFile);
  };

  const handleSimpleMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_CONSULTATION, 'Simplificador')) return;
    setIsSimpleModalOpen(true);
  };

  const handleSimpleSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = `**ACTIVAR MODO SIMPLE CONTRACT (Simplificador - ${branchName})**\n\n`;

    if (modalFile) {
        prompt += `**DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" para su simplificación.\n`;
    }

    if (modalContext.trim()) {
         prompt += `**INSTRUCCIONES / DUDAS ESPECÍFICAS:**\n"${modalContext}"\n\n`;
    }

    prompt += `Por favor, ejecuta el protocolo 'Simple Contract'.\n\n1. Traduce el lenguaje legal denso a un español claro y sencillo.\n2. Resumen las obligaciones clave y los riesgos sin tecnicismos.\n3. Crea una versión 'para humanos' del documento.`;

    onSendMessage(prompt, modalFile);
  };

  const handleAnalyzeVerdict = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Judicial Breaker')) return;

    const branchName = getBranchName();
    const prompt = `**ACTIVAR PROTOCOLO 'JUDICIAL BREAKER' (Análisis de Sentencia - ${branchName})**\n\nHe adjuntado (o descrito) una sentencia o resolución judicial. Necesito que la analices con **perspicacia letal** bajo la ley de **${branchName}**.\n\n1. **Autopsia del Fallo:** Desglosa los 'Considerandos'. Identifica errores lógicos, mala valoración de la prueba o vicios de procedimiento.\n2. **Estrategia de Nulidad/Apelación:** Construye un argumento irrefutable para revocar esta decisión. Cita jurisprudencia superior de ${branchName} que contradiga al juez.\n3. **Blindaje:** Si la sentencia es a favor, dime qué puntos son débiles ante una posible apelación de la contraparte.`;
    onSendMessage(prompt);
  };

  const handleHumanRightsMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Derechos Humanos')) return;

    const branchName = getBranchName();
    const content = isGuidedMode ? summary : input;
    
    const prompt = `**ACTIVAR PROTOCOLO 'DEFENSOR DE DERECHOS HUMANOS' (Especialización en Lesa Humanidad y Corte Penal Internacional - ${branchName})**\n\n**Hechos / Situación:**\n"${content || "Solicito análisis general sobre Derechos Humanos y viabilidad ante la Corte Penal Internacional"}"\n\nPor favor, realiza un análisis jurídico profundo especializado en **Derechos Humanos, Derecho Penal Internacional y Litigio ante la CPI** bajo la jurisdicción de **${branchName}** y el Estatuto de Roma.\n\n1. **Calificación Jurídica:** Determina si los hechos constituyen crímenes de competencia de la CPI (Genocidio, Lesa Humanidad, Guerra) o violaciones de DDHH.\n2. **Admisibilidad y Complementariedad:** Analiza si se cumple el requisito de que el Estado nacional "no puede o no quiere" juzgar.\n3. **Estrategia de Litigio:** Propón la redacción de una Comunicación al Fiscal (Art. 15) o medidas ante el Sistema Interamericano/Europeo según corresponda.`;
    
    onSendMessage(prompt, file);
    setInput('');
    setCategory('');
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setInvolvedParties('');
    setSummary('');
    setDesiredOutcome('');
  };

  const handlePrivacyMode = () => {
      if (isLoading) return;
      if (!checkCredits(COST_COMPLIANCE, 'Privacidad GDPR')) return;
      setPrivacyModalMode('audit');
      setIsPrivacyModalOpen(true);
  };

  const handleDraftPrivacyPolicy = () => {
      if (isLoading) return;
      if (!checkCredits(COST_COMPLIANCE, 'Redacción Privacidad')) return;
      setPrivacyModalMode('draft');
      setIsPrivacyModalOpen(true);
  };

  const handlePrivacySubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    
    if (privacyModalMode === 'audit') {
        let prompt = `**ACTIVAR MODO PRIVACY GUARD (GDPR y Protección de Datos - ${branchName})**\n\n`;

        if (modalFile) {
            prompt += `**DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" para auditoría de privacidad.\n`;
        }

        if (modalContext.trim()) {
             prompt += `**ÁREAS DE ENFOQUE / INSTRUCCIONES:**\n"${modalContext}"\n\n`;
        }

        prompt += `Por favor, ejecuta el protocolo 'Privacy Guard' (GDPR).\n\n1. Evalúa el cumplimiento normativo (GDPR, CCPA o Ley Local de ${branchName}) del texto proporcionado.\n2. Identifica riesgos críticos como falta de base legal, retención indefinida o medidas de seguridad insuficientes.\n3. Propón las cláusulas exactas que faltan para blindar el cumplimiento.`;

        onSendMessage(prompt, modalFile);
    } else {
        let prompt = `**ACTIVAR MODO PRIVACY GUARD (Redacción de Política de Privacidad - ${branchName})**\n\n`;
      
        if (modalFile) {
            prompt += `**CONTEXTO ADJUNTO:** Ver archivo "${modalFile.name}" para detalles de la empresa/operación.\n`;
        }
        
        if (modalContext.trim()) {
             prompt += `**DESCRIPCIÓN DE LA EMPRESA / CONTEXTO DE DATOS:**\n"${modalContext}"\n\n`;
        }
        
        prompt += `Genera una política de privacidad profesional.\n\n1) Explicar tratamiento de datos.\n2) Bases legales.\n3) Finalidades.\n4) Plazos de conservación.\n5) Derechos del titular.\n6) Transferencias internacionales.\n7) Medidas de seguridad.\n8) Procedimiento para ejercer derechos.`;

        onSendMessage(prompt, modalFile);
    }
  };

  const handleComplianceMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Compliance Risk')) return;
    setComplianceModalMode('risk');
    setIsComplianceModalOpen(true);
  };

  const handleInvestigationMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Compliance Investigation')) return;
    setComplianceModalMode('investigation');
    setIsComplianceModalOpen(true);
  };
  
  const handleEvaluationMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Evaluation')) return;
    setComplianceModalMode('evaluation');
    setIsComplianceModalOpen(true);
  };

  const handleProgramMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Compliance Program')) return;
    setComplianceModalMode('program');
    setIsComplianceModalOpen(true);
  };

  const handleMatrixMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Risk Matrix')) return;
    setComplianceModalMode('matrix');
    setIsComplianceModalOpen(true);
  };

  const handleRemediationMode = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Remediation Plan')) return;
    setComplianceModalMode('remediation');
    setIsComplianceModalOpen(true);
  };

  const handleComplianceSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    
    if (complianceModalMode === 'risk') {
        let prompt = `**ACTIVAR MODO RISK GUARD (Compliance Corporativo - ${branchName})**\n\n`;

        if (modalFile) {
            prompt += `**DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" para mapeo de riesgos.\n`;
        }

        if (modalContext.trim()) {
             prompt += `**CONTEXTO / ÁREAS CRÍTICAS:**\n"${modalContext}"\n\n`;
        }

        prompt += `Por favor, ejecuta el protocolo 'Risk Guard'.\n\n1. Realiza un mapeo de riesgos corporativos (Corrupción, Fraude, Lavado de Activos, etc.) basado en la información.\n2. Clasifica cada riesgo como ALTO, MEDIO o BAJO.\n3. Propón controles específicos y medidas de mitigación para cada riesgo detectado.`;

        onSendMessage(prompt, modalFile);
    } else if (complianceModalMode === 'investigation') {
        let prompt = `**ACTIVAR MODO COMPLIANCE (Investigación Interna - ${branchName})**\n\n`;
        
        if (modalFile) {
            prompt += `**EVIDENCIA / DOCUMENTO ADJUNTO:** Se ha proporcionado el archivo "${modalFile.name}" como evidencia base.\n`;
        }

        if (modalContext.trim()) {
             prompt += `**RESUMEN DEL CASO / SOSPECHAS:**\n"${modalContext}"\n\n`;
        }
        
        prompt += `Realiza un plan profesional de investigación interna.\n\n1) Resumen del caso.\n2) Identificación de sospechas.\n3) Evidencia disponible.\n4) Entrevistas necesarias.\n5) Plan paso a paso.\n6) Conclusiones posibles.\n7) Medidas disciplinarias sugeridas.`;
        
        onSendMessage(prompt, modalFile);
    } else if (complianceModalMode === 'evaluation') {
        let prompt = `**ACTIVAR MODO COMPLIANCE (Evaluación de Incumplimientos - ${branchName})**\n\n`;
        
        if (modalFile) {
            prompt += `**EVIDENCIA ADJUNTA:** "${modalFile.name}"\n`;
        }
        if (modalContext.trim()) {
            prompt += `**HECHOS A EVALUAR:**\n"${modalContext}"\n\n`;
        }

        prompt += `Evalúa incumplimientos de forma directa y profesional.\n\n1) Analiza hechos.\n2) Define normas aplicables.\n3) Evalúa si hay incumplimiento.\n4) Identifica riesgos legales.\n5) Propón medidas correctivas inmediatas.\n6) Señala sanciones posibles.`;
        
        onSendMessage(prompt, modalFile);
    } else if (complianceModalMode === 'program') {
        let prompt = `**ACTIVAR MODO COMPLIANCE (Programa de Cumplimiento - ${branchName})**\n\n`;
        
        if (modalFile) {
            prompt += `**DOCUMENTOS BASE:** "${modalFile.name}"\n`;
        }
        if (modalContext.trim()) {
            prompt += `**CONTEXTO DE LA EMPRESA:**\n"${modalContext}"\n\n`;
        }
        
        prompt += `Crea un programa de cumplimiento integral.\n\n1) Diagnóstico inicial.\n2) Políticas internas.\n3) Mapa de riesgos.\n4) Controles y auditorías.\n5) Canal de denuncias.\n6) Formación interna.\n7) Monitoreo continuo.\n8) Medidas disciplinarias.`;
        
        onSendMessage(prompt, modalFile);
    } else if (complianceModalMode === 'matrix') {
        let prompt = `**ACTIVAR MODO COMPLIANCE (Matriz de Riesgos - ${branchName})**\n\n`;
        
        if (modalFile) {
            prompt += `**DOCUMENTOS BASE:** "${modalFile.name}"\n`;
        }
        if (modalContext.trim()) {
            prompt += `**CONTEXTO DEL PROYECTO/EMPRESA:**\n"${modalContext}"\n\n`;
        }
        
        prompt += `Genera una matriz de riesgos profesional.\n\n1) Enumera riesgos.\n2) Asigna impacto (1–5).\n3) Asigna probabilidad (1–5).\n4) Calcula valor (impacto x probabilidad).\n5) Recomienda controles.`;
        
        onSendMessage(prompt, modalFile);
    } else if (complianceModalMode === 'remediation') {
        let prompt = `**ACTIVAR MODO COMPLIANCE (Plan de Remediación - ${branchName})**\n\n`;
        
        if (modalFile) {
            prompt += `**DOCUMENTOS BASE / INFORMES:** "${modalFile.name}"\n`;
        }
        if (modalContext.trim()) {
            prompt += `**CONTEXTO DEL INCIDENTE / FALLA:**\n"${modalContext}"\n\n`;
        }
        
        prompt += `Crea un plan claro y profesional de remediación.\n\n1) Identifica fallas críticas.\n2) Señala riesgos inmediatos.\n3) Propón medidas urgentes (24–72 horas).\n4) Propón medidas de mediano plazo.\n5) Precisa responsables internos.\n6) Define KPIs de mejora.`;
        
        onSendMessage(prompt, modalFile);
    }
  };

  const handleDraftEthics = () => {
      if (isLoading) return;
      if (!checkCredits(COST_COMPLIANCE, 'Ethics Code')) return;

      const content = isGuidedMode ? summary : input.trim();
      const userFile = file;

      if (!content && !userFile) {
          alert("⚠️ INFORMACIÓN REQUERIDA: Para redactar el Código de Ética, por favor describe la empresa (industria, número de empleados, valores clave) en el cuadro de texto o adjunta un documento con el contexto.");
          return;
      }

      const branchName = getBranchName();
      let prompt = `**ACTIVAR MODO COMPLIANCE (Redacción de Código de Ética - ${branchName})**\n\n`;
      
      if (userFile) {
          prompt += `**CONTEXTO ADJUNTO:** Ver archivo "${userFile.name}" para detalles de la empresa.\n`;
      }
      
      prompt += `**DESCRIPCIÓN DE LA EMPRESA / CONTEXTO:**\n"${content}"\n\n`;
      prompt += `INSTRUCCIÓN: Actúa como un experto en ética corporativa y redacta un **Código de Ética y Conducta** completo y profesional para esta organización, cumpliendo con los estándares de ${branchName}.\n\n1. **Principios:** Define valores no negociables.\n2. **Conductas:** Establece normas claras sobre anticorrupción, conflicto de intereses, regalos, acoso y seguridad.\n3. **Canal de Denuncia:** Diseña un protocolo de reporte y sanciones.\n4. **Formato:** Listo para implementar.`;

      onSendMessage(prompt, userFile);
      
      setInput('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      setFile(null);
      setSummary('');
  };

  const handleLaborConflict = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Labor Conflict')) return;
    setEmploymentModalMode('conflict');
    setIsEmploymentModalOpen(true);
  };

  const handleDismissalAnalysis = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Dismissal Analysis')) return;
    setEmploymentModalMode('dismissal');
    setIsEmploymentModalOpen(true);
  };

  const handleDismissalLetter = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Dismissal Letter')) return;
    setEmploymentModalMode('letter');
    setIsEmploymentModalOpen(true);
  };

  const handleSeveranceCalc = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Severance Calc')) return;
    setEmploymentModalMode('calc');
    setIsEmploymentModalOpen(true);
  };

  const handleHarassment = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Harassment Protocol')) return;
    setEmploymentModalMode('harassment');
    setIsEmploymentModalOpen(true);
  };

  const handleLaborContract = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Labor Contract')) return;
    setEmploymentModalMode('contract');
    setIsEmploymentModalOpen(true);
  };

  const handleLaborAudit = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Labor Audit')) return;
    setEmploymentModalMode('audit');
    setIsEmploymentModalOpen(true);
  };

  const handleLaborInvestigation = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Labor Investigation')) return;
    setEmploymentModalMode('investigation');
    setIsEmploymentModalOpen(true);
  };

  const handleEmploymentSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    
    if (employmentModalMode === 'conflict') {
        let prompt = `**ACTIVAR MODO WORKPLACE GUARDIAN (Conflicto Laboral - ${branchName})**\n\n`;
        if (modalFile) prompt += `**EVIDENCIA ADJUNTA:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**DETALLES DEL CONFLICTO:**\n"${modalContext}"\n\n`;
        prompt += `Analiza el caso laboral con precisión profesional.\n\n1) Hechos relevantes.\n2) Problema jurídico.\n3) Derechos vulnerados.\n4) Riesgos del empleador / trabajador.\n5) Estrategia y pasos.`;
        onSendMessage(prompt, modalFile);
    } else if (employmentModalMode === 'dismissal') {
        let prompt = `**ACTIVAR MODO WORKPLACE GUARDIAN (Análisis de Despido - ${branchName})**\n\n`;
        if (modalFile) prompt += `**CARTA DE DESPIDO / EVIDENCIA:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**SITUACIÓN:**\n"${modalContext}"\n\n`;
        prompt += `Evalúa la legalidad del despido.\n\n1) Causal invocada.\n2) Evidencia disponible.\n3) Cumplimiento de plazos.\n4) Riesgos.\n5) Indemnizaciones estimadas.`;
        onSendMessage(prompt, modalFile);
    } else if (employmentModalMode === 'letter') {
        let prompt = `**ACTIVAR MODO WORKPLACE GUARDIAN (Carta de Despido - ${branchName})**\n\n`;
        if (modalContext.trim()) prompt += `**HECHOS Y CAUSAL:**\n"${modalContext}"\n\n`;
        prompt += `Redacta la carta de despido con estándar profesional.\n\nHechos, causal, fundamentos, formalidad.`;
        onSendMessage(prompt, modalFile);
    } else if (employmentModalMode === 'calc') {
        let prompt = `**ACTIVAR MODO WORKPLACE GUARDIAN (Cálculo de Finiquito - ${branchName})**\n\n`;
        if (modalContext.trim()) prompt += `**DATOS SALARIALES:**\n"${modalContext}"\n\n`;
        prompt += `Calcula indemnizaciones según ley aplicable.\n\nSolicitar: salario, antigüedad, causal, beneficios.`;
        onSendMessage(prompt, modalFile);
    } else if (employmentModalMode === 'harassment') {
        let prompt = `**ACTIVAR MODO WORKPLACE GUARDIAN (Acoso Laboral - ${branchName})**\n\n`;
        if (modalFile) prompt += `**PRUEBAS / RELATO:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**HECHOS:**\n"${modalContext}"\n\n`;
        prompt += `Evalúa el caso de acoso laboral y da pasos concretos.\n\nHechos, evidencia, medidas, riesgos.`;
        onSendMessage(prompt, modalFile);
    } else if (employmentModalMode === 'contract') {
        let prompt = `**ACTIVAR MODO WORKPLACE GUARDIAN (Contrato Laboral - ${branchName})**\n\n`;
        if (modalFile) prompt += `**DATOS / PLANTILLA:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**CONDICIONES:**\n"${modalContext}"\n\n`;
        prompt += `Genera contrato laboral profesional.\n\nDefiniciones, funciones, horario, salario, confidencialidad, IP, datos, terminación.`;
        onSendMessage(prompt, modalFile);
    } else if (employmentModalMode === 'audit') {
        let prompt = `**ACTIVAR MODO WORKPLACE GUARDIAN (Auditoría Laboral - ${branchName})**\n\n`;
        if (modalFile) prompt += `**DOCUMENTOS / REGLAMENTOS:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**CONTEXTO:**\n"${modalContext}"\n\n`;
        prompt += `Genera auditoría laboral: riesgos, incumplimientos y mejoras.`;
        onSendMessage(prompt, modalFile);
    } else if (employmentModalMode === 'investigation') {
        let prompt = `**ACTIVAR MODO WORKPLACE GUARDIAN (Investigación Laboral - ${branchName})**\n\n`;
        if (modalFile) prompt += `**DENUNCIA / EVIDENCIA:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**DETALLES:**\n"${modalContext}"\n\n`;
        prompt += `Genera protocolo completo para investigar denuncias laborales.`;
        onSendMessage(prompt, modalFile);
    }
  };

  const handleMergersDD = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Due Diligence')) return;
    setMergersModalMode('dd_legal');
    setIsMergersModalOpen(true);
  };
  const handleMergersRisk = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'M&A Risk')) return;
    setMergersModalMode('risk_analysis');
    setIsMergersModalOpen(true);
  };
  const handleMergersTermSheet = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Term Sheet')) return;
    setMergersModalMode('term_sheet');
    setIsMergersModalOpen(true);
  };
  const handleMergersSPA = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'SPA')) return;
    setMergersModalMode('spa');
    setIsMergersModalOpen(true);
  };
  const handleMergersAPA = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'APA')) return;
    setMergersModalMode('apa');
    setIsMergersModalOpen(true);
  };
  const handleMergersMatrix = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'M&A Matrix')) return;
    setMergersModalMode('matrix');
    setIsMergersModalOpen(true);
  };
  const handleMergersStrategy = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'M&A Strategy')) return;
    setMergersModalMode('strategy');
    setIsMergersModalOpen(true);
  };
  const handleMergersSummary = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'M&A Summary')) return;
    setMergersModalMode('summary');
    setIsMergersModalOpen(true);
  };

  const handleMergersSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let promptBase = `**ACTIVAR MODO M&A MASTER (${branchName})**\n\n`;
    let instructions = "";

    if (mergersModalMode === 'dd_legal') {
        promptBase += "**MODALIDAD: Due Diligence Legal**\n";
        instructions = "Haz due diligence: contratos, litigios, IP, datos, laboral, tributario.";
    } else if (mergersModalMode === 'risk_analysis') {
        promptBase += "**MODALIDAD: Análisis de Riesgos M&A**\n";
        instructions = "Evalúa los riesgos legales de la transacción. Clasificar riesgos: ALTO / MEDIO / BAJO.";
    } else if (mergersModalMode === 'term_sheet') {
        promptBase += "**MODALIDAD: Redacción Term Sheet**\n";
        instructions = "Crea un Term Sheet completo, claro y negociable.";
    } else if (mergersModalMode === 'spa') {
        promptBase += "**MODALIDAD: Redacción SPA (Share Purchase Agreement)**\n";
        instructions = "Genera contrato de compra de acciones (SPA) profesional.";
    } else if (mergersModalMode === 'apa') {
        promptBase += "**MODALIDAD: Redacción APA (Asset Purchase Agreement)**\n";
        instructions = "Genera contrato APA completo.";
    } else if (mergersModalMode === 'matrix') {
        promptBase += "**MODALIDAD: Matriz de Riesgos M&A**\n";
        instructions = "Crea matriz: riesgo, impacto, probabilidad, mitigación.";
    } else if (mergersModalMode === 'strategy') {
        promptBase += "**MODALIDAD: Estrategia de Negociación**\n";
        instructions = "Diseña estrategia de compra/venta inteligente.";
    } else if (mergersModalMode === 'summary') {
        promptBase += "**MODALIDAD: Resumen Ejecutivo M&A**\n";
        instructions = "Crea un resumen ejecutivo para inversionistas.";
    }

    if (modalFile) promptBase += `**DOCUMENTO ADJUNTO:** "${modalFile.name}"\n`;
    if (modalContext.trim()) promptBase += `**CONTEXTO / DETALLES:**\n"${modalContext}"\n\n`;
    promptBase += `INSTRUCCIÓN:\n${instructions}`;

    onSendMessage(promptBase, modalFile);
  };

  const handleCriminalAnalysis = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Criminal Analysis')) return;
    setCriminalModalMode('analysis');
    setIsCriminalModalOpen(true);
  };

  const handleCriminalClassification = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Criminal Classification')) return;
    setCriminalModalMode('classification');
    setIsCriminalModalOpen(true);
  };

  const handleCriminalDefense = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Criminal Defense')) return;
    setCriminalModalMode('defense');
    setIsCriminalModalOpen(true);
  };

  const handleCriminalProsecution = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Criminal Prosecution')) return;
    setCriminalModalMode('prosecution');
    setIsCriminalModalOpen(true);
  };

  const handleCriminalCalculation = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Penalty Calculation')) return;
    setCriminalModalMode('calculation');
    setIsCriminalModalOpen(true);
  };

  const handleCriminalLitigation = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Litigation Prep')) return;
    setCriminalModalMode('litigation');
    setIsCriminalModalOpen(true);
  };

  const handleCriminalNegotiation = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Criminal Negotiation')) return;
    setCriminalModalMode('negotiation');
    setIsCriminalModalOpen(true);
  };

  const handleCriminalEvidence = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Evidence Analysis')) return;
    setCriminalModalMode('evidence');
    setIsCriminalModalOpen(true);
  };

  const handleCriminalSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = "";

    if (criminalModalMode === 'analysis') {
        prompt = `**ACTIVAR MODO CRIMINAL DEFENSE (Análisis Penal - ${branchName})**\n\n`;
        if (modalFile) prompt += `**EXPEDIENTE / DENUNCIA:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**HECHOS:**\n"${modalContext}"\n\n`;
        prompt += `Describe delitos posibles, elementos, pruebas y riesgos penales.`;
    } else if (criminalModalMode === 'classification') {
        prompt = `**ACTIVAR MODO CRIMINAL DEFENSE (Tipificación - ${branchName})**\n\n`;
        if (modalFile) prompt += `**DOCUMENTOS:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**HECHOS A TIPIFICAR:**\n"${modalContext}"\n\n`;
        prompt += `Determina si los hechos constituyen delito y cuál.`;
    } else if (criminalModalMode === 'defense') {
        prompt = `**ACTIVAR MODO CRIMINAL DEFENSE (Estrategia de Defensa - ${branchName})**\n\n`;
        if (modalFile) prompt += `**ACUSACIÓN / IMPUTACIÓN:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**CONTEXTO DE DEFENSA:**\n"${modalContext}"\n\n`;
        prompt += `Diseña defensa, argumentos y pruebas para contrarrestar imputaciones.`;
    } else if (criminalModalMode === 'prosecution') {
        prompt = `**ACTIVAR MODO CRIMINAL DEFENSE (Estrategia de Querellante - ${branchName})**\n\n`;
        if (modalFile) prompt += `**ANTECEDENTES:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**HECHOS:**\n"${modalContext}"\n\n`;
        prompt += `Crea estrategia ofensiva clara.`;
    } else if (criminalModalMode === 'calculation') {
        prompt = `**ACTIVAR MODO CRIMINAL DEFENSE (Cálculo de Pena - ${branchName})**\n\n`;
        if (modalFile) prompt += `**DOCUMENTOS:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**DELITOS Y CIRCUNSTANCIAS:**\n"${modalContext}"\n\n`;
        prompt += `Calcula riesgos concretos de pena y escenarios.`;
    } else if (criminalModalMode === 'litigation') {
        prompt = `**ACTIVAR MODO CRIMINAL DEFENSE (Litigación Oral - ${branchName})**\n\n`;
        if (modalFile) prompt += `**CARPETA INVESTIGATIVA:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**ESTRATEGIA:**\n"${modalContext}"\n\n`;
        prompt += `Prepara interrogatorios, alegatos y líneas de defensa.`;
    } else if (criminalModalMode === 'negotiation') {
        prompt = `**ACTIVAR MODO CRIMINAL DEFENSE (Negociación y Salidas Alternativas - ${branchName})**\n\n`;
        if (modalFile) prompt += `**ANTECEDENTES:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**OBJETIVO:**\n"${modalContext}"\n\n`;
        prompt += `Proponer acuerdos, suspensión, reparación y reducciones.`;
    } else if (criminalModalMode === 'evidence') {
        prompt = `**ACTIVAR MODO CRIMINAL DEFENSE (Análisis de Evidencia - ${branchName})**\n\n`;
        if (modalFile) prompt += `**MEDIOS DE PRUEBA:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**PUNTOS A EVALUAR:**\n"${modalContext}"\n\n`;
        prompt += `Evalúa fuerza probatoria, debilidades y admisibilidad.`;
    }

    onSendMessage(prompt, modalFile);
  };

  const handleTaxAnalysis = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Tax Analysis')) return;
    setTaxModalMode('analysis');
    setIsTaxModalOpen(true);
  };

  const handleTaxPlanning = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Tax Planning')) return;
    setTaxModalMode('planning');
    setIsTaxModalOpen(true);
  };

  const handleTaxAudit = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Tax Audit Risk')) return;
    setTaxModalMode('audit');
    setIsTaxModalOpen(true);
  };

  const handleTaxDefense = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Tax Defense')) return;
    setTaxModalMode('defense');
    setIsTaxModalOpen(true);
  };

  const handleTaxEfficiency = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Tax Efficiency')) return;
    setTaxModalMode('efficiency');
    setIsTaxModalOpen(true);
  };

  const handleTaxCompliance = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Tax Compliance')) return;
    setTaxModalMode('compliance');
    setIsTaxModalOpen(true);
  };

  const handleTaxSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = "";

    if (taxModalMode === 'analysis') {
        prompt = `**ACTIVAR MODO TAX MASTER (Análisis de Obligaciones - ${branchName})**\n\n`;
        if (modalFile) prompt += `**DOCUMENTOS / BALANCES:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**SITUACIÓN:**\n"${modalContext}"\n\n`;
        prompt += `Identifica obligaciones, riesgos y estrategias fiscales.`;
    } else if (taxModalMode === 'planning') {
        prompt = `**ACTIVAR MODO TAX MASTER (Planificación Fiscal - ${branchName})**\n\n`;
        if (modalFile) prompt += `**DATOS FINANCIEROS:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**OBJETIVO:**\n"${modalContext}"\n\n`;
        prompt += `Propón ahorro fiscal legal, deducciones y estructuras.`;
    } else if (taxModalMode === 'audit') {
        prompt = `**ACTIVAR MODO TAX MASTER (Riesgo de Fiscalización - ${branchName})**\n\n`;
        if (modalFile) prompt += `**ANTECEDENTES:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**OPERACIONES:**\n"${modalContext}"\n\n`;
        prompt += `Evalúa probabilidad de fiscalización y riesgos.`;
    } else if (taxModalMode === 'defense') {
        prompt = `**ACTIVAR MODO TAX MASTER (Litigio Tributario - ${branchName})**\n\n`;
        if (modalFile) prompt += `**NOTIFICACIÓN / GIRO:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**SITUACIÓN:**\n"${modalContext}"\n\n`;
        prompt += `Diseña defensa ante el SII/Fisco.`;
    } else if (taxModalMode === 'efficiency') {
        prompt = `**ACTIVAR MODO TAX MASTER (Eficiencia Tributaria - ${branchName})**\n\n`;
        if (modalFile) prompt += `**ESTRUCTURA ACTUAL:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**CONTEXTO:**\n"${modalContext}"\n\n`;
        prompt += `Evalúa si la estructura actual es eficiente o riesgosa.`;
    } else if (taxModalMode === 'compliance') {
        prompt = `**ACTIVAR MODO TAX MASTER (Auditoría de Cumplimiento - ${branchName})**\n\n`;
        if (modalFile) prompt += `**REGISTROS / FACTURAS:** "${modalFile.name}"\n`;
        if (modalContext.trim()) prompt += `**PROCEDIMIENTOS:**\n"${modalContext}"\n\n`;
        prompt += `Revisa facturación, IVA, créditos y errores comunes.`;
    }

    onSendMessage(prompt, modalFile);
  };

  const handleCorporateIncorporation = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Incorporation')) return;
    setCorporateModalMode('incorporation');
    setIsCorporateModalOpen(true);
  };
  const handleCorporateGovernance = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Corporate Governance')) return;
    setCorporateModalMode('governance');
    setIsCorporateModalOpen(true);
  };
  const handleCorporateMinutes = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Minutes')) return;
    setCorporateModalMode('minutes');
    setIsCorporateModalOpen(true);
  };
  const handleCorporateContracts = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Commercial Contracts')) return;
    setCorporateModalMode('contracts');
    setIsCorporateModalOpen(true);
  };
  const handleCorporateShareholders = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Shareholders Agreement')) return;
    setCorporateModalMode('shareholders');
    setIsCorporateModalOpen(true);
  };
  const handleCorporateAudit = () => {
    if (isLoading) return;
    if (!checkCredits(COST_COMPLIANCE, 'Corporate Audit')) return;
    setCorporateModalMode('audit');
    setIsCorporateModalOpen(true);
  };
  const handleCorporatePolicies = () => {
    if (isLoading) return;
    if (!checkCredits(COST_DRAFT_DOC, 'Corporate Policies')) return;
    setCorporateModalMode('policies');
    setIsCorporateModalOpen(true);
  };
  const handleCorporateRestructuring = () => {
    if (isLoading) return;
    if (!checkCredits(COST_SPECIAL_TOOL, 'Restructuring')) return;
    setCorporateModalMode('restructuring');
    setIsCorporateModalOpen(true);
  };

  const handleCorporateSubmit = (modalFile: File | null, modalContext: string) => {
    const branchName = getBranchName();
    let prompt = "";

    if (corporateModalMode === 'incorporation') {
        prompt = `**ACTIVAR MODO CORPORATE MASTER (Constitución de Sociedad - ${branchName})**\n\n`;
        prompt += `Genera estatutos, objeto social y estructura de la empresa.`;
    } else if (corporateModalMode === 'governance') {
        prompt = `**ACTIVAR MODO CORPORATE MASTER (Gobierno Corporativo - ${branchName})**\n\n`;
        prompt += `Crea protocolos, roles, comités y reglas internas.`;
    } else if (corporateModalMode === 'minutes') {
        prompt = `**ACTIVAR MODO CORPORATE MASTER (Actas de Directorio/Junta - ${branchName})**\n\n`;
        prompt += `Redacta actas corporativas completas.`;
    } else if (corporateModalMode === 'contracts') {
        prompt = `**ACTIVAR MODO CORPORATE MASTER (Contratos Comerciales - ${branchName})**\n\n`;
        prompt += `Genera o mejora contratos comerciales.`;
    } else if (corporateModalMode === 'shareholders') {
        prompt = `**ACTIVAR MODO CORPORATE MASTER (Pactos de Accionistas - ${branchName})**\n\n`;
        prompt += `Genera shareholder agreement profesional.`;
    } else if (corporateModalMode === 'audit') {
        prompt = `**ACTIVAR MODO CORPORATE MASTER (Auditoría Legal Interna - ${branchName})**\n\n`;
        prompt += `Audita prácticas internas.`;
    } else if (corporateModalMode === 'policies') {
        prompt = `**ACTIVAR MODO CORPORATE MASTER (Políticas Administrativas - ${branchName})**\n\n`;
        prompt += `Genera políticas internas claves.`;
    } else if (corporateModalMode === 'restructuring') {
        prompt = `**ACTIVAR MODO CORPORATE MASTER (Reorganización Empresarial - ${branchName})**\n\n`;
        prompt += `Crea plan de reorganización completo.`;
    }

    if (modalFile) prompt += `\n**DOCUMENTO ADJUNTO:** "${modalFile.name}"`;
    if (modalContext.trim()) prompt += `\n**CONTEXTO:**\n"${modalContext}"`;

    onSendMessage(prompt, modalFile);
  };


  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  // ... (categories definitions remain the same) ...
  const usCategories = [
    { value: "", label: "Selecciona una categoría (opcional)" },
    { value: "Producto defectuoso o diferente", label: "Producto defectuoso o diferente" },
    { value: "Estafa o fraude en marketplace", label: "Estafa o fraude en marketplace" },
    { value: "Suspensión de cuenta (autor/vendedor)", label: "Suspensión de cuenta (autor/vendedor)" },
    { value: "Regalías o pagos no recibidos", label: "Regalías o pagos no recibidos" },
    { value: "Financial Fraud / Scams", label: "General Fraud / Scams (Estafas)" },
    { value: "Otro tipo de problema", label: "Otro tipo de problema" },
  ];

  const clCategories = [
    { value: "", label: "Selecciona una categoría (opcional)" },
    { value: "Problemas con Compras / SERNAC", label: "Problemas con Compras / SERNAC" },
    { value: "Conflictos de Contrato (Civil)", label: "Conflictos de Contrato (Civil)" },
    { value: "Asuntos de Familia (Pensión, Visitas)", label: "Asuntos de Familia (Pensión, Visitas)" },
    { value: "Defensa Penal (Estafa, Hurto)", label: "Defensa Penal (Estafa, Hurto)" },
    { value: "Estafas y Defraudaciones", label: "Estafas y Defraudaciones" },
    { value: "Otro Tipo de Problema Legal", label: "Otro Tipo de Problema Legal" },
  ];
  
  const mxCategories = [
    { value: "", label: "Selecciona una categoría (opcional)" },
    { value: "Queja de Consumo / PROFECO", label: "Queja de Consumo / PROFECO" },
    { value: "Incumplimiento de Contrato (Civil/Mercantil)", label: "Incumplimiento de Contrato (Civil/Mercantil)" },
    { value: "Asuntos Familiares (Pensión, Divorcio)", label: "Asuntos Familiares (Pensión, Divorcio)" },
    { value: "Defensa Penal (Fraude, Robo)", label: "Defensa Penal (Fraude, Robo)" },
    { value: "Fraudes y Estafas", label: "Fraudes y Estafas" },
    { value: "Problema con servicio financiero / CONDUSEF", label: "Problema con servicio financiero / CONDUSEF" },
    { value: "Otro Tipo de Problema Legal", label: "Otro Tipo de Problema Legal" },
  ];

  const esCategories = [
    { value: "", label: "Selecciona una categoría (opcional)" },
    { value: "Reclamación de Consumo (OCU)", label: "Reclamación de Consumo (OCU)" },
    { value: "Incumplimiento de Contrato (Civil)", label: "Incumplimiento de Contrato (Civil)" },
    { value: "Derecho de Familia (Divorcio, Custodia)", label: "Derecho de Familia (Divorcio, Custodia)" },
    { value: "Estafas y Fraudes", label: "Estafas y Fraudes" },
    { value: "Problemas con la Vivienda (Alquiler, Comunidad)", label: "Problemas con la Vivienda (Alquiler, Comunidad)" },
    { value: "Derecho Laboral (Despidos, Reclamaciones)", label: "Derecho Laboral (Despidos, Reclamaciones)" },
    { value: "Otro Tipo de Problema Legal", label: "Otro Tipo de Problema Legal" },
  ];
  
  const immigrationCategories = [
      { value: "", label: "Selecciona tipo de trámite (opcional)" },
      { value: "Visa de Turismo / Negocios", label: "Visa de Turismo / Negocios" },
      { value: "Residencia / Green Card", label: "Residencia / Green Card" },
      { value: "Asilo Político / Refugio", label: "Asilo Político / Refugio" },
      { value: "Ciudadanía / Nacionalidad", label: "Ciudadanía / Nacionalidad" },
      { value: "Estafa de Inmigración / Fraude", label: "Estafa de Inmigración / Fraude" },
      { value: "Defensa contra Deportación", label: "Defensa contra Deportación" },
      { value: "Visa de Trabajo / Talento", label: "Visa de Trabajo / Talento" },
      { value: "Visa de Estudiante", label: "Visa de Estudiante" },
  ];
  
  const getCategories = () => {
    switch(branch) {
      case 'USA': return usCategories;
      case 'Chile': return clCategories;
      case 'Mexico': return mxCategories;
      case 'Spain': return esCategories;
      case 'Immigration': return immigrationCategories;
      default: return [];
    }
  }

  const getRoleLabels = () => {
    switch(branch) {
        case 'USA':
            return { plaintiff: 'Plaintiff', defendant: 'Defendant' };
        case 'Immigration':
             return { plaintiff: 'Solicitante', defendant: 'Patrocinador' };
        default:
            return { plaintiff: 'Demandante', defendant: 'Demandado' };
    }
  }

  const getRoleButtonClasses = (role: string) => {
    const baseClasses = "py-2 px-4 text-sm font-semibold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 disabled:opacity-50";
    if (role === clientRole) {
        return `${baseClasses} bg-blue-600 text-white shadow-md border border-blue-400`;
    }
    return `${baseClasses} bg-gray-700 text-gray-300 hover:bg-gray-600`;
  };

  const categories = getCategories();
  const roleLabels = getRoleLabels();
  const isSubmitDisabled = isLoading;

  return (
    <div className="bg-gray-800 p-4 rounded-b-lg border-t border-blue-400/30 shrink-0">
      <div className="flex flex-col gap-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={isLoading}
          aria-label="Categoría del Problema"
          className="w-full p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
        >
          {categories.map(cat => (
            <option key={cat.value} value={cat.value} disabled={cat.value === ""}>
              {cat.label}
            </option>
          ))}
        </select>

        <div className="flex flex-col gap-2">
            <label className="block text-sm font-medium text-gray-300">
                {branch === 'Immigration' ? '¿Cuál es tu situación?' : '¿Cuál es tu rol en este caso?'} <span className="text-red-500 font-bold" title="Obligatorio">*</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                <button onClick={() => setClientRole('demandante')} disabled={isLoading} className={getRoleButtonClasses('demandante')}>
                    {roleLabels.plaintiff}
                </button>
                <button onClick={() => setClientRole('demandado')} disabled={isLoading} className={getRoleButtonClasses('demandado')}>
                    {roleLabels.defendant}
                </button>
                {branch !== 'Immigration' && (
                    <>
                        <button onClick={() => setClientRole('testador')} disabled={isLoading} className={getRoleButtonClasses('testador')}>
                            Testador 👨‍⚖️
                        </button>
                        <button onClick={() => setClientRole('testadora')} disabled={isLoading} className={getRoleButtonClasses('testadora')}>
                            Testadora 👩‍⚖️
                        </button>
                        <button onClick={() => setClientRole('heredero')} disabled={isLoading} className={getRoleButtonClasses('heredero')}>
                            Heredero 👨‍👦
                        </button>
                        <button onClick={() => setClientRole('heredera')} disabled={isLoading} className={getRoleButtonClasses('heredera')}>
                            Heredera 👩‍👧
                        </button>
                    </>
                )}
            </div>
        </div>

        {/* Dashboard de Herramientas (Siempre Visible) */}
        <div className="flex flex-wrap gap-2 mt-1">
            <button
                onClick={handleLegalConsultation}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-sky-400 hover:text-sky-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-sky-400/10 px-3 py-2 rounded-md border border-sky-400/20"
                title={`Solicitar análisis jurídico y recomendación (${COST_CONSULTATION} créditos)`}
            >
                <ScaleIcon className="w-4 h-4" />
                Consulta Jurídica
            </button>
            <button
                onClick={handleDraftDocument}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-green-400 hover:text-green-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-green-400/10 px-3 py-2 rounded-md border border-green-400/20"
                title={`Generar escrito judicial (${COST_DRAFT_DOC} créditos)`}
            >
                <DocumentIcon className="w-4 h-4" />
                Escrito Judicial
            </button>
            <button
                onClick={handleInheritanceInquiry}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-amber-500 hover:text-amber-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-amber-500/10 px-3 py-2 rounded-md border border-amber-500/20"
                title={`Consultar sobre trámites de Herencia (${COST_CONSULTATION} créditos)`}
            >
                <InheritanceIcon className="w-4 h-4" />
                Consulta Herencia
            </button>
            <button
                onClick={handleDraftWill}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-yellow-500 hover:text-yellow-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-yellow-500/10 px-3 py-2 rounded-md border border-yellow-500/20"
                title={`Redactar Testamento Legal (${COST_DRAFT_DOC} créditos)`}
            >
                <WillIcon className="w-4 h-4" />
                Redactar Testamento
            </button>
            <button
                onClick={handleSpellbookMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-indigo-400 hover:text-indigo-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-indigo-400/10 px-3 py-2 rounded-md border border-indigo-400/20"
                title={`Revisar Contrato / Spellbook (${COST_SPECIAL_TOOL} créditos)`}
            >
                <SpellbookIcon className="w-4 h-4" />
                Contratos (Spellbook)
            </button>
            <button
                onClick={handleBreakerMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-violet-400 hover:text-violet-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-violet-400/10 px-3 py-2 rounded-md border border-violet-400/20"
                title={`Detectar Cláusulas Abusivas (${COST_SPECIAL_TOOL} créditos)`}
            >
                <BreakerIcon className="w-4 h-4" />
                Cláusulas Abusivas
            </button>
            <button
                onClick={handleSimpleMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-lime-400 hover:text-lime-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-lime-400/10 px-3 py-2 rounded-md border border-lime-400/20"
                title={`Simplificar Contrato (${COST_CONSULTATION} créditos)`}
            >
                <SimpleIcon className="w-4 h-4" />
                Simplificador
            </button>
            <button
                onClick={handlePrivacyMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-emerald-400 hover:text-emerald-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-emerald-400/10 px-3 py-2 rounded-md border border-emerald-400/20"
                title={`Evaluar cumplimiento de privacidad (${COST_COMPLIANCE} créditos)`}
            >
                <PrivacyIcon className="w-4 h-4" />
                Privacidad (GDPR)
            </button>
            <button
                onClick={handleDraftPrivacyPolicy}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-emerald-400 hover:text-emerald-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-emerald-400/10 px-3 py-2 rounded-md border border-emerald-400/20"
                title={`Generar Política de Privacidad (${COST_COMPLIANCE} créditos)`}
            >
                <PrivacyIcon className="w-4 h-4" />
                Redactar Política Privacidad
            </button>
            <button
                onClick={handleComplianceMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-slate-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-slate-400/10 px-3 py-2 rounded-md border border-slate-400/20"
                title={`Mapeo de Riesgos Corporativos (${COST_COMPLIANCE} créditos)`}
            >
                <ComplianceIcon className="w-4 h-4" />
                Compliance
            </button>
            <button
                onClick={handleDraftEthics}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-slate-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-slate-400/10 px-3 py-2 rounded-md border border-slate-400/20"
                title={`Generar Código de Ética (${COST_COMPLIANCE} créditos)`}
            >
                <ComplianceIcon className="w-4 h-4" />
                Redactar Código Ética
            </button>
            <button
                onClick={handleInvestigationMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-slate-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-slate-400/10 px-3 py-2 rounded-md border border-slate-400/20"
                title={`Generar Plan de Investigación Interna (${COST_COMPLIANCE} créditos)`}
            >
                <ComplianceIcon className="w-4 h-4" />
                Investigación Interna
            </button>
            <button
                onClick={handleEvaluationMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-slate-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-slate-400/10 px-3 py-2 rounded-md border border-slate-400/20"
                title={`Evaluar Incumplimiento Normativo (${COST_COMPLIANCE} créditos)`}
            >
                <ComplianceIcon className="w-4 h-4" />
                Evaluar Incumplimiento
            </button>
            <button
                onClick={handleProgramMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-slate-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-slate-400/10 px-3 py-2 rounded-md border border-slate-400/20"
                title={`Diseñar Programa de Cumplimiento (${COST_COMPLIANCE} créditos)`}
            >
                <ComplianceIcon className="w-4 h-4" />
                Programa de Cumplimiento
            </button>
            <button
                onClick={handleMatrixMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-slate-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-slate-400/10 px-3 py-2 rounded-md border border-slate-400/20"
                title={`Generar Matriz de Riesgos (${COST_COMPLIANCE} créditos)`}
            >
                <ComplianceIcon className="w-4 h-4" />
                Matriz de Riesgos
            </button>
            <button
                onClick={handleRemediationMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-slate-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-slate-400/10 px-3 py-2 rounded-md border border-slate-400/20"
                title={`Generar Plan de Remediación (${COST_COMPLIANCE} créditos)`}
            >
                <ComplianceIcon className="w-4 h-4" />
                Plan de Remediación
            </button>
             <button
                onClick={handleLaborConflict}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-500 hover:text-cyan-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-500/10 px-3 py-2 rounded-md border border-cyan-500/20"
                title={`Analizar Conflictos Laborales (${COST_SPECIAL_TOOL} créditos)`}
            >
                <EmploymentIcon className="w-4 h-4" />
                Conflicto Laboral
            </button>
             <button
                onClick={handleDismissalAnalysis}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-500 hover:text-cyan-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-500/10 px-3 py-2 rounded-md border border-cyan-500/20"
                title={`Analizar Legalidad de Despido (${COST_SPECIAL_TOOL} créditos)`}
            >
                <EmploymentIcon className="w-4 h-4" />
                Analizar Despido
            </button>
             <button
                onClick={handleDismissalLetter}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-500 hover:text-cyan-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-500/10 px-3 py-2 rounded-md border border-cyan-500/20"
                title={`Redactar Carta de Despido (${COST_DRAFT_DOC} créditos)`}
            >
                <EmploymentIcon className="w-4 h-4" />
                Redactar Carta Despido
            </button>
             <button
                onClick={handleSeveranceCalc}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-500 hover:text-cyan-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-500/10 px-3 py-2 rounded-md border border-cyan-500/20"
                title={`Calcular Finiquito (${COST_SPECIAL_TOOL} créditos)`}
            >
                <EmploymentIcon className="w-4 h-4" />
                Calcular Finiquito
            </button>
             <button
                onClick={handleHarassment}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-500 hover:text-cyan-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-500/10 px-3 py-2 rounded-md border border-cyan-500/20"
                title={`Protocolo de Acoso Laboral (${COST_SPECIAL_TOOL} créditos)`}
            >
                <EmploymentIcon className="w-4 h-4" />
                Acoso Laboral
            </button>
            <button
                onClick={handleLaborContract}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-500 hover:text-cyan-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-500/10 px-3 py-2 rounded-md border border-cyan-500/20"
                title={`Redactar Contrato de Trabajo (${COST_DRAFT_DOC} créditos)`}
            >
                <EmploymentIcon className="w-4 h-4" />
                Contrato Laboral
            </button>
            <button
                onClick={handleLaborAudit}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-500 hover:text-cyan-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-500/10 px-3 py-2 rounded-md border border-cyan-500/20"
                title={`Auditoría Laboral (${COST_COMPLIANCE} créditos)`}
            >
                <EmploymentIcon className="w-4 h-4" />
                Auditoría Laboral
            </button>
            <button
                onClick={handleLaborInvestigation}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-500 hover:text-cyan-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-500/10 px-3 py-2 rounded-md border border-cyan-500/20"
                title={`Investigación Laboral (${COST_COMPLIANCE} créditos)`}
            >
                <EmploymentIcon className="w-4 h-4" />
                Investigación Laboral
            </button>
            <button
                onClick={handleMergersDD}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-pink-500 hover:text-pink-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-pink-500/10 px-3 py-2 rounded-md border border-pink-500/20"
                title={`Due Diligence Legal M&A (${COST_COMPLIANCE} créditos)`}
            >
                <MergersIcon className="w-4 h-4" />
                Due Diligence M&A
            </button>
            <button
                onClick={handleMergersRisk}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-pink-500 hover:text-pink-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-pink-500/10 px-3 py-2 rounded-md border border-pink-500/20"
                title={`Evaluación de Riesgos M&A (${COST_SPECIAL_TOOL} créditos)`}
            >
                <MergersIcon className="w-4 h-4" />
                Riesgos M&A
            </button>
            <button
                onClick={handleMergersTermSheet}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-pink-500 hover:text-pink-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-pink-500/10 px-3 py-2 rounded-md border border-pink-500/20"
                title={`Redactar Term Sheet (${COST_DRAFT_DOC} créditos)`}
            >
                <MergersIcon className="w-4 h-4" />
                Term Sheet
            </button>
            <button
                onClick={handleMergersSPA}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-pink-500 hover:text-pink-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-pink-500/10 px-3 py-2 rounded-md border border-pink-500/20"
                title={`Redactar SPA (${COST_DRAFT_DOC} créditos)`}
            >
                <MergersIcon className="w-4 h-4" />
                Redactar SPA
            </button>
            <button
                onClick={handleMergersAPA}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-pink-500 hover:text-pink-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-pink-500/10 px-3 py-2 rounded-md border border-pink-500/20"
                title={`Redactar APA (${COST_DRAFT_DOC} créditos)`}
            >
                <MergersIcon className="w-4 h-4" />
                Redactar APA
            </button>
            <button
                onClick={handleMergersMatrix}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-pink-500 hover:text-pink-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-pink-500/10 px-3 py-2 rounded-md border border-pink-500/20"
                title={`Matriz Riesgos M&A (${COST_SPECIAL_TOOL} créditos)`}
            >
                <MergersIcon className="w-4 h-4" />
                Matriz Riesgos M&A
            </button>
            <button
                onClick={handleMergersStrategy}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-pink-500 hover:text-pink-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-pink-500/10 px-3 py-2 rounded-md border border-pink-500/20"
                title={`Estrategia M&A (${COST_SPECIAL_TOOL} créditos)`}
            >
                <MergersIcon className="w-4 h-4" />
                Estrategia M&A
            </button>
            <button
                onClick={handleMergersSummary}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-pink-500 hover:text-pink-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-pink-500/10 px-3 py-2 rounded-md border border-pink-500/20"
                title={`Resumen Ejecutivo M&A (${COST_SPECIAL_TOOL} créditos)`}
            >
                <MergersIcon className="w-4 h-4" />
                Resumen Ejecutivo
            </button>
            <button
                onClick={handleCriminalAnalysis}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-stone-400 hover:text-stone-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-stone-400/10 px-3 py-2 rounded-md border border-stone-400/20"
                title={`Análisis de Riesgo Penal (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CriminalIcon className="w-4 h-4" />
                Análisis Penal
            </button>
            <button
                onClick={handleCriminalClassification}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-stone-400 hover:text-stone-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-stone-400/10 px-3 py-2 rounded-md border border-stone-400/20"
                title={`Tipificación Delictiva (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CriminalIcon className="w-4 h-4" />
                Tipificar Delito
            </button>
            <button
                onClick={handleCriminalDefense}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-stone-400 hover:text-stone-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-stone-400/10 px-3 py-2 rounded-md border border-stone-400/20"
                title={`Estrategia Defensa (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CriminalIcon className="w-4 h-4" />
                Estrategia Defensa
            </button>
            <button
                onClick={handleCriminalProsecution}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-stone-400 hover:text-stone-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-stone-400/10 px-3 py-2 rounded-md border border-stone-400/20"
                title={`Estrategia Querellante (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CriminalIcon className="w-4 h-4" />
                Estrategia Querellante
            </button>
            <button
                onClick={handleCriminalCalculation}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-stone-400 hover:text-stone-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-stone-400/10 px-3 py-2 rounded-md border border-stone-400/20"
                title={`Calcular Pena (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CriminalIcon className="w-4 h-4" />
                Calcular Pena
            </button>
            <button
                onClick={handleCriminalLitigation}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-stone-400 hover:text-stone-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-stone-400/10 px-3 py-2 rounded-md border border-stone-400/20"
                title={`Litigación Oral (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CriminalIcon className="w-4 h-4" />
                Litigación Oral
            </button>
            <button
                onClick={handleCriminalNegotiation}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-stone-400 hover:text-stone-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-stone-400/10 px-3 py-2 rounded-md border border-stone-400/20"
                title={`Acuerdos y Salidas (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CriminalIcon className="w-4 h-4" />
                Acuerdos y Salidas
            </button>
            <button
                onClick={handleCriminalEvidence}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-stone-400 hover:text-stone-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-stone-400/10 px-3 py-2 rounded-md border border-stone-400/20"
                title={`Análisis de Prueba (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CriminalIcon className="w-4 h-4" />
                Análisis de Prueba
            </button>
            <button
                onClick={handleTaxAnalysis}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-green-500 hover:text-green-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-green-500/10 px-3 py-2 rounded-md border border-green-500/20"
                title={`Análisis Fiscal (${COST_SPECIAL_TOOL} créditos)`}
            >
                <TaxIcon className="w-4 h-4" />
                Análisis Fiscal
            </button>
            <button
                onClick={handleTaxPlanning}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-green-500 hover:text-green-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-green-500/10 px-3 py-2 rounded-md border border-green-500/20"
                title={`Planificación Fiscal (${COST_SPECIAL_TOOL} créditos)`}
            >
                <TaxIcon className="w-4 h-4" />
                Planificación Fiscal
            </button>
            <button
                onClick={handleTaxAudit}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-green-500 hover:text-green-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-green-500/10 px-3 py-2 rounded-md border border-green-500/20"
                title={`Riesgo Auditoría (${COST_SPECIAL_TOOL} créditos)`}
            >
                <TaxIcon className="w-4 h-4" />
                Riesgo Auditoría
            </button>
            <button
                onClick={handleTaxDefense}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-green-500 hover:text-green-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-green-500/10 px-3 py-2 rounded-md border border-green-500/20"
                title={`Defensa Tributaria (${COST_SPECIAL_TOOL} créditos)`}
            >
                <TaxIcon className="w-4 h-4" />
                Defensa Tributaria
            </button>
            <button
                onClick={handleTaxEfficiency}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-green-500 hover:text-green-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-green-500/10 px-3 py-2 rounded-md border border-green-500/20"
                title={`Eficiencia Fiscal (${COST_SPECIAL_TOOL} créditos)`}
            >
                <TaxIcon className="w-4 h-4" />
                Eficiencia Fiscal
            </button>
            <button
                onClick={handleTaxCompliance}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-green-500 hover:text-green-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-green-500/10 px-3 py-2 rounded-md border border-green-500/20"
                title={`Auditoría IVA/Factura (${COST_SPECIAL_TOOL} créditos)`}
            >
                <TaxIcon className="w-4 h-4" />
                Auditoría IVA/Factura
            </button>
            <button
                onClick={handleCorporateIncorporation}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-zinc-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-zinc-400/10 px-3 py-2 rounded-md border border-zinc-400/20"
                title={`Constitución (${COST_DRAFT_DOC} créditos)`}
            >
                <CorporateIcon className="w-4 h-4" />
                Constitución
            </button>
            <button
                onClick={handleCorporateGovernance}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-zinc-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-zinc-400/10 px-3 py-2 rounded-md border border-zinc-400/20"
                title={`Gobierno Corporativo (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CorporateIcon className="w-4 h-4" />
                Gobierno Corporativo
            </button>
            <button
                onClick={handleCorporateMinutes}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-zinc-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-zinc-400/10 px-3 py-2 rounded-md border border-zinc-400/20"
                title={`Actas y Juntas (${COST_DRAFT_DOC} créditos)`}
            >
                <CorporateIcon className="w-4 h-4" />
                Actas y Juntas
            </button>
            <button
                onClick={handleCorporateContracts}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-zinc-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-zinc-400/10 px-3 py-2 rounded-md border border-zinc-400/20"
                title={`Contratos (${COST_DRAFT_DOC} créditos)`}
            >
                <CorporateIcon className="w-4 h-4" />
                Contratos
            </button>
            <button
                onClick={handleCorporateShareholders}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-zinc-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-zinc-400/10 px-3 py-2 rounded-md border border-zinc-400/20"
                title={`Pactos Accionistas (${COST_DRAFT_DOC} créditos)`}
            >
                <CorporateIcon className="w-4 h-4" />
                Pactos Accionistas
            </button>
            <button
                onClick={handleCorporateAudit}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-zinc-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-zinc-400/10 px-3 py-2 rounded-md border border-zinc-400/20"
                title={`Auditoría Legal (${COST_COMPLIANCE} créditos)`}
            >
                <CorporateIcon className="w-4 h-4" />
                Auditoría Legal
            </button>
            <button
                onClick={handleCorporatePolicies}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-zinc-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-zinc-400/10 px-3 py-2 rounded-md border border-zinc-400/20"
                title={`Políticas Internas (${COST_DRAFT_DOC} créditos)`}
            >
                <CorporateIcon className="w-4 h-4" />
                Políticas Internas
            </button>
            <button
                onClick={handleCorporateRestructuring}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-zinc-400 hover:text-zinc-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-zinc-400/10 px-3 py-2 rounded-md border border-zinc-400/20"
                title={`Reorganización (${COST_SPECIAL_TOOL} créditos)`}
            >
                <CorporateIcon className="w-4 h-4" />
                Reorganización
            </button>
            <button
                onClick={handleAnalyticsMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cyan-400 hover:text-cyan-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-cyan-400/10 px-3 py-2 rounded-md border border-cyan-400/20"
                title={`Análisis de Litigios (${COST_SPECIAL_TOOL} créditos)`}
            >
                <AnalyticsIcon className="w-4 h-4" />
                Análisis de Litigios
            </button>
            <button
                onClick={handleHarveyMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-orange-400 hover:text-orange-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-orange-400/10 px-3 py-2 rounded-md border border-orange-400/20"
                title={`Investigación (Harvey) (${COST_SPECIAL_TOOL} créditos)`}
            >
                <HarveyIcon className="w-4 h-4" />
                Investigación (Harvey)
            </button>
            <button
                onClick={handleDiligenMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-teal-400 hover:text-teal-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-teal-400/10 px-3 py-2 rounded-md border border-teal-400/20"
                title={`Debida Diligencia (Diligen) (${COST_SPECIAL_TOOL} créditos)`}
            >
                <DiligenIcon className="w-4 h-4" />
                Debida Diligencia (Diligen)
            </button>
            <button
                onClick={handleLexisMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-rose-500 hover:text-rose-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-rose-500/10 px-3 py-2 rounded-md border border-rose-500/20"
                title={`Validación (Lexis+) (${COST_SPECIAL_TOOL} créditos)`}
            >
                <LexisIcon className="w-4 h-4" />
                Validación (Lexis+)
            </button>
            <button
                onClick={handleAnalyzeVerdict}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-fuchsia-500 hover:text-fuchsia-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-fuchsia-500/10 px-3 py-2 rounded-md border border-fuchsia-500/20"
                title={`Analizar Sentencia (${COST_SPECIAL_TOOL} créditos)`}
            >
                <VerdictIcon className="w-4 h-4" />
                Analizar Sentencia
            </button>
             <button
                onClick={handleHumanRightsMode}
                disabled={isLoading}
                className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-red-500 hover:text-red-400 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors bg-red-500/10 px-3 py-2 rounded-md border border-red-500/20"
                title={`Derechos Humanos / CPI (${COST_SPECIAL_TOOL} créditos)`}
            >
                <HumanRightsIcon className="w-4 h-4" />
                Derechos Humanos / CPI
            </button>
        </div>

        {/* Modo Guiado Toggle */}
        <div className="flex items-center mt-1 mb-1">
             <button 
                onClick={() => setIsGuidedMode(!isGuidedMode)}
                disabled={isLoading}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
            >
                <SparklesIcon className="w-4 h-4" />
                {isGuidedMode ? 'Modo Simple' : 'Modo Guiado'}
            </button>
        </div>

        {isGuidedMode ? (
          <div className="space-y-3 mt-1">
            <div>
              <label htmlFor="involved" className="block text-sm font-medium text-gray-300 mb-1">
                {branch === 'Immigration' ? 'País de Destino y Origen' : 'Personas Involucradas (Opcional)'}
              </label>
              <input id="involved" type="text" value={involvedParties} onChange={(e) => setInvolvedParties(e.target.value)} placeholder={branch === 'Immigration' ? "Ej: Soy Colombiano, quiero vivir en España" : "Ej: Yo y mi arrendador, una tienda online..."} className="w-full p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all" disabled={isLoading} />
            </div>
            <div>
              <label htmlFor="summary" className="block text-sm font-medium text-gray-300 mb-1">
                {branch === 'Immigration' ? 'Tu Situación Actual' : 'Resumen de lo Sucedido'} <span className="text-red-400">*</span>
              </label>
              <textarea id="summary" value={summary} onChange={(e) => setSummary(e.target.value)} placeholder={branch === 'Immigration' ? "Entré como turista, busco trabajo..." : "Describe brevemente los hechos (en español o inglés)."} className="w-full h-24 p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none" disabled={isLoading} rows={4} />
            </div>
            <div>
              <label htmlFor="outcome" className="block text-sm font-medium text-gray-300 mb-1">
                ¿Qué te gustaría lograr? (Opcional)
              </label>
              <input id="outcome" type="text" value={desiredOutcome} onChange={(e) => setDesiredOutcome(e.target.value)} placeholder="Ej: Obtener la nacionalidad, permiso de trabajo..." className="w-full p-3 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all" disabled={isLoading} />
            </div>
          </div>
        ) : (
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={branch === 'Immigration' ? "Describe tu caso migratorio (inglés o español)..." : "Describe tu situación legal (inglés o español) o adjunta un documento..."}
              className="w-full h-24 p-4 bg-gray-900 text-gray-200 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
              disabled={isLoading}
              rows={3}
            />
        )}
        
        <div className="flex items-center justify-end gap-2 mt-1">
            {file && (
              <div className="flex items-center gap-2 bg-gray-900 border border-gray-700 px-3 py-1.5 rounded-lg mr-auto">
                <span className="text-xs text-gray-300 truncate max-w-[150px]">{file.name}</span>
                <button 
                  onClick={() => {
                      setFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                  }} 
                  disabled={isLoading}
                  className="text-gray-400 hover:text-white disabled:text-gray-600 transition-colors"
                  aria-label="Remove file"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="application/pdf,image/*,.doc,.docx,.txt"
            />
            <button
              onClick={handleTriggerFileUpload}
              disabled={isLoading}
              className="p-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white disabled:cursor-not-allowed disabled:text-gray-600 transition-colors"
              aria-label="Adjuntar archivo"
              title="Adjuntar archivo"
            >
              <PaperclipIcon className="w-5 h-5" />
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitDisabled}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 transition-colors"
            >
              {isLoading ? 'Enviando...' : `Enviar (${COST_BASIC_MSG} crédito)`}
            </button>
        </div>
      </div>
      
      {/* Legal Consultation Modal */}
      <LegalConsultationModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        onSubmit={handleLegalSubmit}
        branchName={getBranchName()}
      />
      {/* Harvey Modal */}
      <HarveyModal 
        isOpen={isHarveyModalOpen}
        onClose={() => setIsHarveyModalOpen(false)}
        onSubmit={handleHarveySubmit}
        branchName={getBranchName()}
      />
      {/* Lexis Modal */}
      <LexisModal
        isOpen={isLexisModalOpen}
        onClose={() => setIsLexisModalOpen(false)}
        onSubmit={handleLexisSubmit}
        branchName={getBranchName()}
      />
      {/* Spellbook Modal */}
      <SpellbookModal
        isOpen={isSpellbookModalOpen}
        onClose={() => setIsSpellbookModalOpen(false)}
        onSubmit={handleSpellbookSubmit}
        branchName={getBranchName()}
      />
      {/* Diligen Modal */}
      <DiligenModal
        isOpen={isDiligenModalOpen}
        onClose={() => setIsDiligenModalOpen(false)}
        onSubmit={handleDiligenSubmit}
        branchName={getBranchName()}
      />
      {/* Breaker Modal */}
      <BreakerModal
        isOpen={isBreakerModalOpen}
        onClose={() => setIsBreakerModalOpen(false)}
        onSubmit={handleBreakerSubmit}
        branchName={getBranchName()}
      />
      {/* Simple Modal */}
      <SimpleModal
        isOpen={isSimpleModalOpen}
        onClose={() => setIsSimpleModalOpen(false)}
        onSubmit={handleSimpleSubmit}
        branchName={getBranchName()}
      />
      {/* Privacy Modal */}
      <PrivacyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
        onSubmit={handlePrivacySubmit}
        branchName={getBranchName()}
        mode={privacyModalMode}
      />
      {/* Compliance Modal */}
      <ComplianceModal
        isOpen={isComplianceModalOpen}
        onClose={() => setIsComplianceModalOpen(false)}
        onSubmit={handleComplianceSubmit}
        branchName={getBranchName()}
        mode={complianceModalMode}
      />
      {/* Employment Modal */}
      <EmploymentModal
        isOpen={isEmploymentModalOpen}
        onClose={() => setIsEmploymentModalOpen(false)}
        onSubmit={handleEmploymentSubmit}
        branchName={getBranchName()}
        mode={employmentModalMode}
      />
      {/* Mergers Modal */}
      <MergersModal
        isOpen={isMergersModalOpen}
        onClose={() => setIsMergersModalOpen(false)}
        onSubmit={handleMergersSubmit}
        branchName={getBranchName()}
        mode={mergersModalMode}
      />
      {/* Criminal Modal */}
      <CriminalModal
        isOpen={isCriminalModalOpen}
        onClose={() => setIsCriminalModalOpen(false)}
        onSubmit={handleCriminalSubmit}
        branchName={getBranchName()}
        mode={criminalModalMode}
      />
      {/* Tax Modal */}
      <TaxModal
        isOpen={isTaxModalOpen}
        onClose={() => setIsTaxModalOpen(false)}
        onSubmit={handleTaxSubmit}
        branchName={getBranchName()}
        mode={taxModalMode}
      />
      {/* Corporate Modal */}
      <CorporateModal
        isOpen={isCorporateModalOpen}
        onClose={() => setIsCorporateModalOpen(false)}
        onSubmit={handleCorporateSubmit}
        branchName={getBranchName()}
        mode={corporateModalMode}
      />
    </div>
  );
};
