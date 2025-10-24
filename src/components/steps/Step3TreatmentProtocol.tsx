'use client';

import { useState, useEffect } from 'react';
import { CaseData, TreatmentData, TreatmentProcedure } from '@/types';
import { getTreatmentProtocols } from '@/lib/authi';
import { Upload, FileText } from 'lucide-react';

interface Step3Props {
  caseData: CaseData;
  onUpdateCase: (updatedCase: CaseData) => void;
  onNext: () => void;
  onPrevious: () => void;
  treatmentData: TreatmentData[];
}

export default function Step3TreatmentProtocol({
  caseData,
  onUpdateCase,
  onNext,
  onPrevious,
  treatmentData,
}: Step3Props) {
  const [diagnosticProcedures, setDiagnosticProcedures] = useState<TreatmentProcedure[]>([]);
  const [ongoingProcedures, setOngoingProcedures] = useState<TreatmentProcedure[]>([]);
  
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<TreatmentProcedure[]>(
    caseData.selectedDiagnosticProcedures || []
  );
  const [selectedOngoing, setSelectedOngoing] = useState<TreatmentProcedure[]>(
    caseData.selectedOngoingProcedures || []
  );

  useEffect(() => {
    if (caseData.confirmedCondition) {
      const protocols = getTreatmentProtocols(caseData.confirmedCondition, treatmentData);
      setDiagnosticProcedures(protocols.diagnostic);
      setOngoingProcedures(protocols.ongoingManagement);
    }
  }, [caseData.confirmedCondition, treatmentData]);

  const handleToggleDiagnostic = (proc: TreatmentProcedure) => {
    const isSelected = selectedDiagnostic.some(
      (s) => s.description === proc.description && s.code === proc.code
    );

    if (isSelected) {
      setSelectedDiagnostic(selectedDiagnostic.filter(
        (s) => !(s.description === proc.description && s.code === proc.code)
      ));
    } else {
      setSelectedDiagnostic([...selectedDiagnostic, proc]);
    }
  };

  const handleToggleOngoing = (proc: TreatmentProcedure) => {
    const isSelected = selectedOngoing.some(
      (s) => s.description === proc.description && s.code === proc.code
    );

    if (isSelected) {
      setSelectedOngoing(selectedOngoing.filter(
        (s) => !(s.description === proc.description && s.code === proc.code)
      ));
    } else {
      setSelectedOngoing([...selectedOngoing, proc]);
    }
  };

  const handleAddDocumentation = (
    proc: TreatmentProcedure,
    type: 'diagnostic' | 'ongoing',
    docType: 'note' | 'image',
    value: string
  ) => {
    const updateList = type === 'diagnostic' ? selectedDiagnostic : selectedOngoing;
    const setList = type === 'diagnostic' ? setSelectedDiagnostic : setSelectedOngoing;

    const updated = updateList.map((p) => {
      if (p.description === proc.description && p.code === proc.code) {
        return {
          ...p,
          documentation: {
            ...p.documentation,
            [docType]: value,
          },
        };
      }
      return p;
    });

    setList(updated);
  };

  const handleConfirm = () => {
    const updatedCase: CaseData = {
      ...caseData,
      selectedDiagnosticProcedures: selectedDiagnostic,
      selectedOngoingProcedures: selectedOngoing,
      updatedAt: new Date().toISOString(),
    };

    onUpdateCase(updatedCase);
    onNext();
  };

  const renderProcedureCard = (
    proc: TreatmentProcedure,
    isSelected: boolean,
    onToggle: () => void,
    type: 'diagnostic' | 'ongoing'
  ) => {
    return (
      <div
        key={`${proc.description}-${proc.code}`}
        className={`p-4 rounded-lg border-2 transition-colors ${
          isSelected ? 'border-primary bg-primary/5' : 'border-gray-200 bg-white'
        }`}
      >
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggle}
            className="w-5 h-5 mt-0.5 text-primary rounded"
          />
          <div className="flex-1">
            <p className="font-semibold text-gray-900">{proc.description}</p>
            <div className="mt-1 space-y-1 text-sm text-gray-600">
              <p>Code: {proc.code}</p>
              <p>Number Covered: {proc.numberCovered}</p>
            </div>
          </div>
        </label>

        {/* Documentation Section */}
        {isSelected && (
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
            <p className="text-sm font-medium text-gray-700">Documentation:</p>
            
            {/* Note Input */}
            <div>
              <label className="block text-xs text-gray-600 mb-1">Note:</label>
              <textarea
                value={proc.documentation?.note || ''}
                onChange={(e) => handleAddDocumentation(proc, type, 'note', e.target.value)}
                placeholder="Enter findings or results..."
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                rows={2}
              />
            </div>

            {/* Image Upload Placeholder */}
            <div>
              <label className="block text-xs text-gray-600 mb-1">Image Upload:</label>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Upload size={16} />
                  <span>Upload Image</span>
                </button>
                {proc.documentation?.imageUrl && (
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <FileText size={14} />
                    Image attached
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Step 3: Treatment Protocol Generation</h2>
        <p className="text-gray-600">
          Select the diagnostic tests and ongoing management procedures performed. Add documentation for each selected procedure.
        </p>
      </div>

      {/* Diagnostic Basket */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold">Diagnostic Basket</h3>
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
            {selectedDiagnostic.length} selected
          </span>
        </div>
        
        {diagnosticProcedures.length === 0 ? (
          <div className="p-8 bg-gray-50 rounded-lg text-center">
            <p className="text-gray-500">No diagnostic procedures available for this condition.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {diagnosticProcedures.map((proc) =>
              renderProcedureCard(
                proc,
                selectedDiagnostic.some(
                  (s) => s.description === proc.description && s.code === proc.code
                ),
                () => handleToggleDiagnostic(proc),
                'diagnostic'
              )
            )}
          </div>
        )}
      </div>

      {/* Ongoing Management Basket */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold">Ongoing Management Basket</h3>
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
            {selectedOngoing.length} selected
          </span>
        </div>
        
        {ongoingProcedures.length === 0 ? (
          <div className="p-8 bg-gray-50 rounded-lg text-center">
            <p className="text-gray-500">No ongoing management procedures available for this condition.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {ongoingProcedures.map((proc) =>
              renderProcedureCard(
                proc,
                selectedOngoing.some(
                  (s) => s.description === proc.description && s.code === proc.code
                ),
                () => handleToggleOngoing(proc),
                'ongoing'
              )
            )}
          </div>
        )}
      </div>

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
          className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors"
        >
          Confirm Treatment Selection & Continue
        </button>
      </div>
    </div>
  );
}

