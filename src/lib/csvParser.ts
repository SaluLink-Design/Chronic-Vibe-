import Papa from 'papaparse';
import { ConditionData, TreatmentData, MedicineData } from '@/types';

export const parseCSV = <T>(csvContent: string): T[] => {
  const result = Papa.parse<T>(csvContent, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });
  
  return result.data;
};

export const loadConditionsData = (csvContent: string): ConditionData[] => {
  return parseCSV<ConditionData>(csvContent);
};

export const loadTreatmentData = (csvContent: string): TreatmentData[] => {
  return parseCSV<TreatmentData>(csvContent);
};

export const loadMedicineData = (csvContent: string): MedicineData[] => {
  return parseCSV<MedicineData>(csvContent);
};

