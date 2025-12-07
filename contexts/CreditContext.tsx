
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';

interface CreditContextType {
  credits: number;
  deductCredits: (amount: number, toolName: string) => boolean;
  addCredits: (amount: number) => void;
  history: Transaction[];
}

interface Transaction {
  id: string;
  date: string;
  tool: string;
  amount: number;
  type: 'spend' | 'refill';
}

const CreditContext = createContext<CreditContextType | undefined>(undefined);

export const CreditProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize from localStorage or default to 250
  const [credits, setCredits] = useState<number>(() => {
    const saved = localStorage.getItem('gli_credits');
    return saved ? parseInt(saved, 10) : 250;
  });

  const [history, setHistory] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('gli_credit_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('gli_credits', credits.toString());
  }, [credits]);

  useEffect(() => {
    localStorage.setItem('gli_credit_history', JSON.stringify(history));
  }, [history]);

  const deductCredits = (amount: number, toolName: string): boolean => {
    if (credits < amount) {
      return false;
    }
    setCredits(prev => prev - amount);
    
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      date: new Date().toLocaleTimeString(),
      tool: toolName,
      amount: amount,
      type: 'spend'
    };
    setHistory(prev => [newTransaction, ...prev]);
    return true;
  };

  const addCredits = (amount: number) => {
    setCredits(prev => prev + amount);
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      date: new Date().toLocaleTimeString(),
      tool: 'Recarga de Saldo',
      amount: amount,
      type: 'refill'
    };
    setHistory(prev => [newTransaction, ...prev]);
  };

  return (
    <CreditContext.Provider value={{ credits, deductCredits, addCredits, history }}>
      {children}
    </CreditContext.Provider>
  );
};

export const useCredits = () => {
  const context = useContext(CreditContext);
  if (context === undefined) {
    throw new Error('useCredits must be used within a CreditProvider');
  }
  return context;
};
