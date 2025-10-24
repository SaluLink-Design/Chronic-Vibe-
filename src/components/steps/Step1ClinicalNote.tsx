'use client';

import { useState } from 'react';
import { CaseData, ConditionData } from '@/types';
import { extractConditions } from '@/lib/authi';

interface Step1Props {
  caseData: CaseData;
  onUpdateCase: (updatedCase: CaseData) => void;
  onNext: () => void;
  conditionsData: ConditionData[];
}

export default function Step1ClinicalNote({ caseData, onUpdateCase, onNext }: Step1Props) {
  const [clinicalNote, setClinicalNote] = useState(caseData.clinicalNote || '');
  const [analyzing, setAnalyzing] = useState(false);
  const [extractedConditions, setExtractedConditions] = useState<string[]>(
    caseData.extractedConditions || []
  );
  const [selectedCondition, setSelectedCondition] = useState(caseData.confirmedCondition || '');

  const handleAnalyze = () => {
    setAnalyzing(true);
    
    // Simulate analysis delay
    setTimeout(() => {
      const conditions = extractConditions(clinicalNote);
      setExtractedConditions(conditions);
      setAnalyzing(false);
      
      // Auto-select first condition if only one found
      if (conditions.length === 1) {
        setSelectedCondition(conditions[0]);
      }
    }, 1500);
  };

  const handleConfirm = () => {
    if (!selectedCondition) {
      alert('Please select a condition to proceed.');
      return;
    }

    const updatedCase: CaseData = {
      ...caseData,
      clinicalNote,
      extractedConditions,
      confirmedCondition: selectedCondition,
      updatedAt: new Date().toISOString(),
    };

    onUpdateCase(updatedCase);
    onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Step 1: Clinical Note Input and Analysis</h2>
        <p className="text-gray-600">
          Enter or paste the patient's clinical note. Click "Analyse" to extract potential chronic conditions using ClinicalBERT.
        </p>
      </div>

      {/* Clinical Note Input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Patient Notes:
        </label>
        <textarea
          value={clinicalNote}
          onChange={(e) => setClinicalNote(e.target.value)}
          placeholder="Enter clinical notes here..."
          className="w-full h-48 px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      {/* Analyze Button */}
      <div>
        <button
          onClick={handleAnalyze}
          disabled={!clinicalNote.trim() || analyzing}
          className="bg-black text-white px-8 py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          {analyzing ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Analyzing with ClinicalBERT...
            </span>
          ) : (
            'Analyse'
          )}
        </button>
      </div>

      {/* Extracted Conditions */}
      {extractedConditions.length > 0 && (
        <div className="space-y-4 p-6 bg-gray-50 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold">Extracted Conditions:</h3>
          
          <div className="space-y-2">
            {extractedConditions.map((condition) => (
              <label
                key={condition}
                className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                  selectedCondition === condition
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="condition"
                  value={condition}
                  checked={selectedCondition === condition}
                  onChange={(e) => setSelectedCondition(e.target.value)}
                  className="w-5 h-5 text-primary"
                />
                <span className="font-medium">{condition}</span>
              </label>
            ))}
          </div>

          <div className="pt-4">
            <button
              onClick={handleConfirm}
              disabled={!selectedCondition}
              className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Confirm Condition & Continue
            </button>
          </div>
        </div>
      )}

      {extractedConditions.length === 0 && !analyzing && clinicalNote && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800">
            No conditions extracted yet. Click "Analyse" to process the clinical note.
          </p>
        </div>
      )}
    </div>
  );
}

