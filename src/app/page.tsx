'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import WorkflowSteps from '@/components/WorkflowSteps';
import CasesModal from '@/components/CasesModal';
import { CaseData, ConditionData, TreatmentData, MedicineData } from '@/types';
import { generateCaseId } from '@/lib/storage';
import { loadConditionsData, loadTreatmentData, loadMedicineData } from '@/lib/csvParser';

export default function Home() {
  const [showCasesModal, setShowCasesModal] = useState(false);
  const [currentCase, setCurrentCase] = useState<CaseData | null>(null);
  const [conditionsData, setConditionsData] = useState<ConditionData[]>([]);
  const [treatmentData, setTreatmentData] = useState<TreatmentData[]>([]);
  const [medicineData, setMedicineData] = useState<MedicineData[]>([]);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Load CSV data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [conditionsRes, treatmentRes, medicineRes] = await Promise.all([
          fetch('/data/conditions.csv').then((r) => r.text()),
          fetch('/data/treatment.csv').then((r) => r.text()),
          fetch('/data/medicine.csv').then((r) => r.text()),
        ]);

        setConditionsData(loadConditionsData(conditionsRes));
        setTreatmentData(loadTreatmentData(treatmentRes));
        setMedicineData(loadMedicineData(medicineRes));
        setDataLoaded(true);
      } catch (error) {
        console.error('Error loading CSV data:', error);
      }
    };

    loadData();
  }, []);

  const handleNewCase = () => {
    const newCase: CaseData = {
      id: generateCaseId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      clinicalNote: '',
      extractedConditions: [],
      confirmedCondition: '',
      selectedIcdCodes: [],
      selectedDiagnosticProcedures: [],
      selectedOngoingProcedures: [],
      selectedMedications: [],
      chronicRegistrationNote: '',
      exported: false,
    };
    setCurrentCase(newCase);
  };

  const handleLoadCase = (caseData: CaseData) => {
    setCurrentCase(caseData);
    setShowCasesModal(false);
  };

  const handleUpdateCase = (updatedCase: CaseData) => {
    setCurrentCase(updatedCase);
  };

  return (
    <main className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <Sidebar
        onNewCase={handleNewCase}
        onViewCases={() => setShowCasesModal(true)}
      />

      {/* Main Content */}
      <div className="flex-1 ml-[282px]">
        {!dataLoaded ? (
          <div className="flex items-center justify-center h-screen">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-lg text-gray-600">Loading data...</p>
            </div>
          </div>
        ) : currentCase ? (
          <WorkflowSteps
            caseData={currentCase}
            onUpdateCase={handleUpdateCase}
            conditionsData={conditionsData}
            treatmentData={treatmentData}
            medicineData={medicineData}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-screen px-8">
            <div className="text-center max-w-2xl">
              {/* Authi Logo */}
              <div className="mb-8">
                <div className="w-48 h-48 mx-auto rounded-full gradient-purple flex items-center justify-center">
                  <div className="text-6xl font-bold text-white">A</div>
                </div>
              </div>
              
              <h1 className="text-5xl font-bold mb-4">
                Authi 1.0
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Clinical documentation and treatment management for chronic disease patients
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={handleNewCase}
                  className="bg-black text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-gray-800 transition-colors w-full max-w-sm mx-auto block"
                >
                  + New Case
                </button>
                
                <button
                  onClick={() => setShowCasesModal(true)}
                  className="border-2 border-black text-black px-8 py-4 rounded-xl text-lg font-medium hover:bg-gray-100 transition-colors w-full max-w-sm mx-auto block"
                >
                  View Cases
                </button>
              </div>
              
              <div className="mt-12 text-sm text-gray-500">
                <p>Powered by ClinicalBERT • ICD-10 Compliant • PMB Aligned</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Cases Modal */}
      {showCasesModal && (
        <CasesModal
          onClose={() => setShowCasesModal(false)}
          onLoadCase={handleLoadCase}
        />
      )}
    </main>
  );
}

