'use client';

import { useState } from 'react';
import { CaseData } from '@/types';
import { saveCaseToStorage } from '@/lib/storage';
import { downloadPDF } from '@/lib/pdfGenerator';
import { Download, Save, CheckCircle } from 'lucide-react';

interface Step5Props {
  caseData: CaseData;
  onUpdateCase: (updatedCase: CaseData) => void;
  onPrevious: () => void;
}

export default function Step5FinalClaim({ caseData, onUpdateCase, onPrevious }: Step5Props) {
  const [saved, setSaved] = useState(false);
  const [exported, setExported] = useState(caseData.exported || false);

  const handleSaveCase = () => {
    saveCaseToStorage(caseData);
    setSaved(true);
    
    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const handleExportPDF = () => {
    downloadPDF(caseData);
    
    const updatedCase: CaseData = {
      ...caseData,
      exported: true,
      updatedAt: new Date().toISOString(),
    };
    
    saveCaseToStorage(updatedCase);
    onUpdateCase(updatedCase);
    setExported(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Step 5: Final Claim Documentation and Export</h2>
        <p className="text-gray-600">
          Review the complete case documentation and export as PDF for submission to the medical scheme.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Clinical Note */}
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">Clinical Note</h3>
          <p className="text-sm text-gray-600 line-clamp-3">{caseData.clinicalNote}</p>
        </div>

        {/* Confirmed Condition */}
        <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
          <h3 className="font-semibold text-gray-900 mb-2">Confirmed Condition</h3>
          <p className="text-sm font-medium text-primary">{caseData.confirmedCondition}</p>
        </div>
      </div>

      {/* ICD-10 Codes */}
      <div className="p-4 bg-white rounded-lg border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3">ICD-10 Codes ({caseData.selectedIcdCodes.length})</h3>
        <div className="space-y-2">
          {caseData.selectedIcdCodes.map((icd, index) => (
            <div key={index} className="flex items-start gap-2 text-sm">
              <span className="font-mono font-semibold text-primary">{icd.icdCode}</span>
              <span className="text-gray-600">- {icd.icdDescription}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Treatment Protocols */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Diagnostic Basket */}
        <div className="p-4 bg-white rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">
            Diagnostic Basket ({caseData.selectedDiagnosticProcedures.length})
          </h3>
          <div className="space-y-2">
            {caseData.selectedDiagnosticProcedures.map((proc, index) => (
              <div key={index} className="text-sm">
                <p className="font-medium text-gray-900">{proc.description}</p>
                <p className="text-xs text-gray-600">
                  Code: {proc.code} | Coverage: {proc.numberCovered}
                </p>
                {proc.documentation?.note && (
                  <p className="text-xs text-gray-500 mt-1">Note: {proc.documentation.note}</p>
                )}
              </div>
            ))}
            {caseData.selectedDiagnosticProcedures.length === 0 && (
              <p className="text-sm text-gray-400">No diagnostic procedures selected</p>
            )}
          </div>
        </div>

        {/* Ongoing Management Basket */}
        <div className="p-4 bg-white rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">
            Ongoing Management Basket ({caseData.selectedOngoingProcedures.length})
          </h3>
          <div className="space-y-2">
            {caseData.selectedOngoingProcedures.map((proc, index) => (
              <div key={index} className="text-sm">
                <p className="font-medium text-gray-900">{proc.description}</p>
                <p className="text-xs text-gray-600">
                  Code: {proc.code} | Coverage: {proc.numberCovered}
                </p>
                {proc.documentation?.note && (
                  <p className="text-xs text-gray-500 mt-1">Note: {proc.documentation.note}</p>
                )}
              </div>
            ))}
            {caseData.selectedOngoingProcedures.length === 0 && (
              <p className="text-sm text-gray-400">No ongoing management procedures selected</p>
            )}
          </div>
        </div>
      </div>

      {/* Medications */}
      <div className="p-4 bg-white rounded-lg border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3">
          Medications ({caseData.selectedMedications.length})
          {caseData.selectedPlan && (
            <span className="ml-2 text-sm font-normal text-gray-600">
              Plan: {caseData.selectedPlan}
            </span>
          )}
        </h3>
        <div className="space-y-2">
          {caseData.selectedMedications.map((med, index) => (
            <div key={index} className="text-sm">
              <p className="font-medium text-gray-900">{med.medicineNameStrength}</p>
              <p className="text-xs text-gray-600">
                {med.medicineClass} | {med.activeIngredient}
              </p>
            </div>
          ))}
          {caseData.selectedMedications.length === 0 && (
            <p className="text-sm text-gray-400">No medications selected</p>
          )}
        </div>
      </div>

      {/* Chronic Registration Note */}
      {caseData.chronicRegistrationNote && (
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">Chronic Registration Note</h3>
          <p className="text-sm text-gray-600 whitespace-pre-wrap">{caseData.chronicRegistrationNote}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <button
          onClick={onPrevious}
          className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
        >
          Previous
        </button>
        
        <button
          onClick={handleSaveCase}
          className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-xl font-medium hover:bg-primary/5 transition-colors"
        >
          {saved ? (
            <>
              <CheckCircle size={20} />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Save size={20} />
              <span>Save Case</span>
            </>
          )}
        </button>
        
        <button
          onClick={handleExportPDF}
          className="flex items-center justify-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors flex-1"
        >
          <Download size={20} />
          <span>{exported ? 'Export Again (PDF)' : 'Export as PDF'}</span>
        </button>
      </div>

      {/* Success Message */}
      {exported && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
          <CheckCircle className="text-green-600" size={24} />
          <div>
            <p className="font-medium text-green-800">Case exported successfully!</p>
            <p className="text-sm text-green-600">
              The PDF has been downloaded and is ready for submission to the medical scheme.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

