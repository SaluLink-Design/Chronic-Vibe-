'use client';

import { useState } from 'react';
import { CaseData, ConditionData, TreatmentData, MedicineData } from '@/types';
import Step1ClinicalNote from './steps/Step1ClinicalNote';
import Step2IcdMapping from './steps/Step2IcdMapping';
import Step3TreatmentProtocol from './steps/Step3TreatmentProtocol';
import Step4Medication from './steps/Step4Medication';
import Step5FinalClaim from './steps/Step5FinalClaim';

interface WorkflowStepsProps {
  caseData: CaseData;
  onUpdateCase: (updatedCase: CaseData) => void;
  conditionsData: ConditionData[];
  treatmentData: TreatmentData[];
  medicineData: MedicineData[];
}

export default function WorkflowSteps({
  caseData,
  onUpdateCase,
  conditionsData,
  treatmentData,
  medicineData,
}: WorkflowStepsProps) {
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { number: 1, title: 'Clinical Note Input', description: 'Enter and analyze patient notes' },
    { number: 2, title: 'ICD-10 Mapping', description: 'Confirm condition and ICD codes' },
    { number: 3, title: 'Treatment Protocol', description: 'Select diagnostic and management procedures' },
    { number: 4, title: 'Medication Selection', description: 'Choose medications and plan' },
    { number: 5, title: 'Final Documentation', description: 'Review and export claim' },
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Case ID */}
      <div className="border-b border-gray-200 bg-white px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Case ID: {caseData.id}</h2>
            <p className="text-sm text-gray-500">
              Created: {new Date(caseData.createdAt).toLocaleDateString()}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Authi Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full gradient-purple flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-semibold text-lg">Authi 1.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="border-b border-gray-200 bg-gray-50 px-8 py-6">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex flex-col items-center">
                <button
                  onClick={() => setCurrentStep(step.number)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    currentStep === step.number
                      ? 'bg-primary text-white'
                      : currentStep > step.number
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {currentStep > step.number ? '✓' : step.number}
                </button>
                <div className="mt-2 text-center">
                  <p className={`text-sm font-medium ${currentStep === step.number ? 'text-primary' : 'text-gray-600'}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className={`w-24 h-1 mx-4 mb-12 ${currentStep > step.number ? 'bg-green-500' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="px-8 py-8">
        <div className="max-w-5xl mx-auto">
          {currentStep === 1 && (
            <Step1ClinicalNote
              caseData={caseData}
              onUpdateCase={onUpdateCase}
              onNext={handleNext}
              conditionsData={conditionsData}
            />
          )}
          
          {currentStep === 2 && (
            <Step2IcdMapping
              caseData={caseData}
              onUpdateCase={onUpdateCase}
              onNext={handleNext}
              onPrevious={handlePrevious}
              conditionsData={conditionsData}
            />
          )}
          
          {currentStep === 3 && (
            <Step3TreatmentProtocol
              caseData={caseData}
              onUpdateCase={onUpdateCase}
              onNext={handleNext}
              onPrevious={handlePrevious}
              treatmentData={treatmentData}
            />
          )}
          
          {currentStep === 4 && (
            <Step4Medication
              caseData={caseData}
              onUpdateCase={onUpdateCase}
              onNext={handleNext}
              onPrevious={handlePrevious}
              medicineData={medicineData}
            />
          )}
          
          {currentStep === 5 && (
            <Step5FinalClaim
              caseData={caseData}
              onUpdateCase={onUpdateCase}
              onPrevious={handlePrevious}
            />
          )}
        </div>
      </div>
    </div>
  );
}

