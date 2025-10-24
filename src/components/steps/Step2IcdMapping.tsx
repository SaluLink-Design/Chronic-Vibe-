'use client';

import { useState, useEffect } from 'react';
import { CaseData, ConditionData, Condition } from '@/types';
import { mapToIcdCodes } from '@/lib/authi';

interface Step2Props {
  caseData: CaseData;
  onUpdateCase: (updatedCase: CaseData) => void;
  onNext: () => void;
  onPrevious: () => void;
  conditionsData: ConditionData[];
}

export default function Step2IcdMapping({
  caseData,
  onUpdateCase,
  onNext,
  onPrevious,
  conditionsData,
}: Step2Props) {
  const [icdCodes, setIcdCodes] = useState<Condition[]>([]);
  const [selectedIcdCodes, setSelectedIcdCodes] = useState<Condition[]>(
    caseData.selectedIcdCodes || []
  );

  useEffect(() => {
    if (caseData.confirmedCondition) {
      const codes = mapToIcdCodes(caseData.confirmedCondition, conditionsData);
      setIcdCodes(codes);
    }
  }, [caseData.confirmedCondition, conditionsData]);

  const handleToggleIcdCode = (icd: Condition) => {
    const isSelected = selectedIcdCodes.some(
      (selected) => selected.icdCode === icd.icdCode
    );

    if (isSelected) {
      setSelectedIcdCodes(selectedIcdCodes.filter((s) => s.icdCode !== icd.icdCode));
    } else {
      setSelectedIcdCodes([...selectedIcdCodes, icd]);
    }
  };

  const handleConfirm = () => {
    if (selectedIcdCodes.length === 0) {
      alert('Please select at least one ICD-10 code.');
      return;
    }

    const updatedCase: CaseData = {
      ...caseData,
      selectedIcdCodes,
      updatedAt: new Date().toISOString(),
    };

    onUpdateCase(updatedCase);
    onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Step 2: ICD-10 Mapping via Authi 1.0</h2>
        <p className="text-gray-600">
          Authi has mapped your confirmed condition to the following ICD-10 codes. Select all applicable codes.
        </p>
      </div>

      {/* Confirmed Condition */}
      <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
        <p className="text-sm font-medium text-gray-600 mb-1">Confirmed Condition:</p>
        <p className="text-xl font-bold text-primary">{caseData.confirmedCondition}</p>
      </div>

      {/* ICD-10 Codes */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Available ICD-10 Codes:</h3>
        
        {icdCodes.length === 0 ? (
          <div className="p-8 bg-gray-50 rounded-lg text-center">
            <p className="text-gray-500">No ICD codes found for this condition.</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {icdCodes.map((icd) => {
              const isSelected = selectedIcdCodes.some(
                (selected) => selected.icdCode === icd.icdCode
              );

              return (
                <label
                  key={icd.icdCode}
                  className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleToggleIcdCode(icd)}
                    className="w-5 h-5 mt-0.5 text-primary rounded"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{icd.icdCode}</p>
                    <p className="text-sm text-gray-600 mt-1">{icd.icdDescription}</p>
                  </div>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Selected Count */}
      {selectedIcdCodes.length > 0 && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-medium">
            {selectedIcdCodes.length} ICD-10 code{selectedIcdCodes.length !== 1 ? 's' : ''} selected
          </p>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 pt-4">
        <button
          onClick={onPrevious}
          className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
        >
          Previous
        </button>
        
        <button
          onClick={handleConfirm}
          disabled={selectedIcdCodes.length === 0}
          className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Confirm ICD Codes & Continue
        </button>
      </div>
    </div>
  );
}

