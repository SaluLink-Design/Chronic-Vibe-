import { CaseData } from '@/types';

const STORAGE_KEY = 'salulink_cases';

export const saveCaseToStorage = (caseData: CaseData): void => {
  try {
    const cases = getAllCases();
    const existingIndex = cases.findIndex((c) => c.id === caseData.id);
    
    if (existingIndex !== -1) {
      cases[existingIndex] = {
        ...caseData,
        updatedAt: new Date().toISOString(),
      };
    } else {
      cases.push(caseData);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  } catch (error) {
    console.error('Error saving case:', error);
  }
};

export const getAllCases = (): CaseData[] => {
  try {
    const casesJson = localStorage.getItem(STORAGE_KEY);
    return casesJson ? JSON.parse(casesJson) : [];
  } catch (error) {
    console.error('Error loading cases:', error);
    return [];
  }
};

export const getCaseById = (id: string): CaseData | null => {
  const cases = getAllCases();
  return cases.find((c) => c.id === id) || null;
};

export const deleteCaseById = (id: string): void => {
  try {
    const cases = getAllCases();
    const filteredCases = cases.filter((c) => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredCases));
  } catch (error) {
    console.error('Error deleting case:', error);
  }
};

export const generateCaseId = (): string => {
  return `CASE-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

