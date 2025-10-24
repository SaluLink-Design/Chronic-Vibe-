'use client';

import { useState, useEffect } from 'react';
import { CaseData } from '@/types';
import { getAllCases, deleteCaseById } from '@/lib/storage';
import { X, Trash2, FileText, Calendar } from 'lucide-react';

interface CasesModalProps {
  onClose: () => void;
  onLoadCase: (caseData: CaseData) => void;
}

export default function CasesModal({ onClose, onLoadCase }: CasesModalProps) {
  const [cases, setCases] = useState<CaseData[]>([]);

  useEffect(() => {
    loadCases();
  }, []);

  const loadCases = () => {
    const allCases = getAllCases();
    // Sort by most recent first
    const sorted = allCases.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    setCases(sorted);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this case?')) {
      deleteCaseById(id);
      loadCases();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold">Saved Cases</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {cases.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">No saved cases yet</p>
              <p className="text-gray-400 text-sm mt-2">
                Create a new case to get started
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {cases.map((caseData) => (
                <div
                  key={caseData.id}
                  className="p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-primary transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      {/* Case ID and Status */}
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {caseData.id}
                        </h3>
                        {caseData.exported && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            Exported
                          </span>
                        )}
                      </div>

                      {/* Condition */}
                      {caseData.confirmedCondition && (
                        <p className="text-sm text-primary font-medium mb-1">
                          {caseData.confirmedCondition}
                        </p>
                      )}

                      {/* Clinical Note Preview */}
                      {caseData.clinicalNote && (
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                          {caseData.clinicalNote}
                        </p>
                      )}

                      {/* Metadata */}
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>
                            Updated: {new Date(caseData.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        {caseData.selectedIcdCodes.length > 0 && (
                          <span>{caseData.selectedIcdCodes.length} ICD codes</span>
                        )}
                        
                        {caseData.selectedMedications.length > 0 && (
                          <span>{caseData.selectedMedications.length} medications</span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => onLoadCase(caseData)}
                        className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors whitespace-nowrap"
                      >
                        Open
                      </button>
                      
                      <button
                        onClick={() => handleDelete(caseData.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete case"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

