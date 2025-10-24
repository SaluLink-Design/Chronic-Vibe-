export interface Condition {
  name: string;
  icdCode: string;
  icdDescription: string;
}

export interface TreatmentProcedure {
  description: string;
  code: string;
  numberCovered: string;
  documentation?: {
    note?: string;
    imageUrl?: string;
  };
}

export interface TreatmentBasket {
  diagnostic: TreatmentProcedure[];
  ongoingManagement: TreatmentProcedure[];
}

export interface Medication {
  condition: string;
  cdaCore: string;
  cdaExecutive: string;
  medicineClass: string;
  activeIngredient: string;
  medicineNameStrength: string;
  planRestrictions?: string;
}

export type MedicalPlan = 'KeyCare' | 'Core' | 'Priority' | 'Saver' | 'Executive' | 'Comprehensive';

export interface CaseData {
  id: string;
  createdAt: string;
  updatedAt: string;
  
  // Step 1: Clinical Note
  clinicalNote: string;
  
  // Step 2: Condition & ICD
  extractedConditions: string[];
  confirmedCondition: string;
  selectedIcdCodes: Condition[];
  
  // Step 3: Treatment Protocol
  selectedDiagnosticProcedures: TreatmentProcedure[];
  selectedOngoingProcedures: TreatmentProcedure[];
  
  // Step 4: Medication
  selectedPlan?: MedicalPlan;
  selectedMedications: Medication[];
  chronicRegistrationNote: string;
  
  // Step 5: Final Status
  exported: boolean;
  pdfUrl?: string;
}

export interface ConditionData {
  'CHRONIC CONDITIONS': string;
  'ICD-CODE': string;
  'ICD-CODE Description': string;
}

export interface TreatmentData {
  'CONDITION': string;
  'DIAGNOSTIC BASKET': string;
  'DIAGNOSTIC BASKET.1': string;
  'DIAGNOSTIC BASKET.2': string;
  'ONGOING MANAGEMENT BASKET': string;
  'ONGOING MANAGEMENT BASKET.1': string;
  'ONGOING MANAGEMENT BASKET.2': string;
  'ONGOING MANAGEMENT BASKET.3': string;
}

export interface MedicineData {
  'CHRONIC DISEASE LIST CONDITION': string;
  'CDA FOR CORE, PRIORITY AND SAVER PLANS': string;
  'CDA FOR EXECUTIVE AND COMPREHENSIVE PLANS': string;
  'MEDICINE CLASS': string;
  'ACTIVE INGREDIENT': string;
  'MEDICINE NAME AND STRENGTH': string;
}

