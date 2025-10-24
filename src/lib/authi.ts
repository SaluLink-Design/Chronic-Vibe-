import { Condition, TreatmentProcedure, Medication, ConditionData, TreatmentData, MedicineData } from '@/types';

// Target conditions for endocrine system
export const TARGET_CONDITIONS = [
  'Diabetes Insipidus',
  'Diabetes Mellitus Type 1',
  'Diabetes Mellitus Type 2',
];

/**
 * Simulates ClinicalBERT condition extraction using keyword matching
 * In production, this would call a proper ML model API
 */
export const extractConditions = (clinicalNote: string): string[] => {
  const identifiedConditions: string[] = [];
  const noteLower = clinicalNote.toLowerCase();
  
  for (const condition of TARGET_CONDITIONS) {
    if (noteLower.includes(condition.toLowerCase())) {
      identifiedConditions.push(condition);
    }
  }
  
  return identifiedConditions;
};

/**
 * Maps confirmed condition to ICD-10 codes
 */
export const mapToIcdCodes = (
  condition: string,
  conditionsData: ConditionData[]
): Condition[] => {
  const matches = conditionsData.filter((row) =>
    row['CHRONIC CONDITIONS']?.toLowerCase().includes(condition.toLowerCase())
  );
  
  return matches.map((match) => ({
    name: match['CHRONIC CONDITIONS'],
    icdCode: match['ICD-CODE'],
    icdDescription: match['ICD-CODE Description'],
  }));
};

/**
 * Retrieves treatment protocols for a condition
 */
export const getTreatmentProtocols = (
  condition: string,
  treatmentData: TreatmentData[]
): { diagnostic: TreatmentProcedure[]; ongoingManagement: TreatmentProcedure[] } => {
  const matches = treatmentData.filter((row) =>
    row['CONDITION']?.toLowerCase().includes(condition.toLowerCase())
  );
  
  const diagnostic: TreatmentProcedure[] = [];
  const ongoingManagement: TreatmentProcedure[] = [];
  
  matches.forEach((match) => {
    // Parse diagnostic basket
    if (match['DIAGNOSTIC BASKET']) {
      diagnostic.push({
        description: match['DIAGNOSTIC BASKET'],
        code: match['DIAGNOSTIC BASKET.1'] || '',
        numberCovered: match['DIAGNOSTIC BASKET.2'] || '',
      });
    }
    
    // Parse ongoing management basket
    if (match['ONGOING MANAGEMENT BASKET']) {
      ongoingManagement.push({
        description: match['ONGOING MANAGEMENT BASKET'],
        code: match['ONGOING MANAGEMENT BASKET.1'] || '',
        numberCovered: match['ONGOING MANAGEMENT BASKET.2'] || '',
      });
    }
  });
  
  // Remove duplicates
  const uniqueDiagnostic = Array.from(
    new Map(diagnostic.map((item) => [item.description + item.code, item])).values()
  );
  
  const uniqueOngoing = Array.from(
    new Map(ongoingManagement.map((item) => [item.description + item.code, item])).values()
  );
  
  return {
    diagnostic: uniqueDiagnostic,
    ongoingManagement: uniqueOngoing,
  };
};

/**
 * Retrieves medications for a condition
 */
export const getMedications = (
  condition: string,
  medicineData: MedicineData[]
): Medication[] => {
  const matches = medicineData.filter((row) =>
    row['CHRONIC DISEASE LIST CONDITION']?.toLowerCase().includes(condition.toLowerCase())
  );
  
  return matches.map((match) => ({
    condition: match['CHRONIC DISEASE LIST CONDITION'],
    cdaCore: match['CDA FOR CORE, PRIORITY AND SAVER PLANS'],
    cdaExecutive: match['CDA FOR EXECUTIVE AND COMPREHENSIVE PLANS'],
    medicineClass: match['MEDICINE CLASS'],
    activeIngredient: match['ACTIVE INGREDIENT'],
    medicineNameStrength: match['MEDICINE NAME AND STRENGTH'],
    planRestrictions: extractPlanRestrictions(match['MEDICINE NAME AND STRENGTH']),
  }));
};

/**
 * Extracts plan restrictions from medication name
 */
const extractPlanRestrictions = (medicineName: string): string | undefined => {
  const restrictionPatterns = [
    /\(Not available on KeyCare plans\)/i,
    /\(Only Executive and Comprehensive plans\)/i,
  ];
  
  for (const pattern of restrictionPatterns) {
    const match = medicineName.match(pattern);
    if (match) {
      return match[0];
    }
  }
  
  return undefined;
};

/**
 * Filters medications based on selected plan
 */
export const filterMedicationsByPlan = (
  medications: Medication[],
  plan?: string
): Medication[] => {
  if (!plan) return medications;
  
  return medications.map((med) => {
    let isRestricted = false;
    
    if (plan === 'KeyCare' && med.planRestrictions?.includes('Not available on KeyCare')) {
      isRestricted = true;
    }
    
    if (
      (plan === 'Core' || plan === 'Priority' || plan === 'Saver') &&
      med.planRestrictions?.includes('Only Executive and Comprehensive')
    ) {
      isRestricted = true;
    }
    
    return {
      ...med,
      isRestricted,
    } as Medication & { isRestricted: boolean };
  });
};

