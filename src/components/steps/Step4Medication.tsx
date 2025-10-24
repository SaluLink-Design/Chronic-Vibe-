'use client';

import { useState, useEffect } from 'react';
import { CaseData, MedicineData, Medication, MedicalPlan } from '@/types';
import { getMedications, filterMedicationsByPlan } from '@/lib/authi';

interface Step4Props {
  caseData: CaseData;
  onUpdateCase: (updatedCase: CaseData) => void;
  onNext: () => void;
  onPrevious: () => void;
  medicineData: MedicineData[];
}

const MEDICAL_PLANS: MedicalPlan[] = [
  'KeyCare',
  'Core',
  'Priority',
  'Saver',
  'Executive',
  'Comprehensive',
];

export default function Step4Medication({
  caseData,
  onUpdateCase,
  onNext,
  onPrevious,
  medicineData,
}: Step4Props) {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [filteredMedications, setFilteredMedications] = useState<(Medication & { isRestricted?: boolean })[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<MedicalPlan | undefined>(caseData.selectedPlan);
  const [selectedMedications, setSelectedMedications] = useState<Medication[]>(
    caseData.selectedMedications || []
  );
  const [registrationNote, setRegistrationNote] = useState(caseData.chronicRegistrationNote || '');

  useEffect(() => {
    if (caseData.confirmedCondition) {
      const meds = getMedications(caseData.confirmedCondition, medicineData);
      setMedications(meds);
    }
  }, [caseData.confirmedCondition, medicineData]);

  useEffect(() => {
    const filtered = filterMedicationsByPlan(medications, selectedPlan) as (Medication & { isRestricted?: boolean })[];
    setFilteredMedications(filtered);
  }, [medications, selectedPlan]);

  const handleToggleMedication = (med: Medication & { isRestricted?: boolean }) => {
    if (med.isRestricted) {
      alert('This medication is not available for the selected plan.');
      return;
    }

    const isSelected = selectedMedications.some(
      (s) => s.medicineNameStrength === med.medicineNameStrength
    );

    if (isSelected) {
      setSelectedMedications(
        selectedMedications.filter((s) => s.medicineNameStrength !== med.medicineNameStrength)
      );
    } else {
      setSelectedMedications([...selectedMedications, med]);
    }
  };

  const handleConfirm = () => {
    if (selectedMedications.length === 0) {
      alert('Please select at least one medication.');
      return;
    }

    const updatedCase: CaseData = {
      ...caseData,
      selectedPlan,
      selectedMedications,
      chronicRegistrationNote: registrationNote,
      updatedAt: new Date().toISOString(),
    };

    onUpdateCase(updatedCase);
    onNext();
  };

  // Group medications by class
  const groupedMedications = filteredMedications.reduce((acc, med) => {
    const className = med.medicineClass || 'Other';
    if (!acc[className]) {
      acc[className] = [];
    }
    acc[className].push(med);
    return acc;
  }, {} as Record<string, (Medication & { isRestricted?: boolean })[]>);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Step 4: Medication Mapping and Selection</h2>
        <p className="text-gray-600">
          Select the medical plan and choose appropriate medications from the formulary.
        </p>
      </div>

      {/* Plan Filter */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Medical Plan:</label>
        <div className="flex flex-wrap gap-2">
          {MEDICAL_PLANS.map((plan) => (
            <button
              key={plan}
              onClick={() => setSelectedPlan(plan)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedPlan === plan
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {plan}
            </button>
          ))}
        </div>
      </div>

      {/* Medications by Class */}
      <div className="space-y-6">
        {Object.keys(groupedMedications).length === 0 ? (
          <div className="p-8 bg-gray-50 rounded-lg text-center">
            <p className="text-gray-500">No medications available for this condition.</p>
          </div>
        ) : (
          Object.entries(groupedMedications).map(([className, meds]) => (
            <div key={className} className="space-y-3">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{className}</h3>
                <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                  {meds.filter((m) => !m.isRestricted).length} available
                </span>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {meds.map((med, index) => {
                  const isSelected = selectedMedications.some(
                    (s) => s.medicineNameStrength === med.medicineNameStrength
                  );
                  const isRestricted = med.isRestricted || false;

                  return (
                    <label
                      key={`${med.medicineNameStrength}-${index}`}
                      className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                        isRestricted
                          ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                          : isSelected
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleMedication(med)}
                        disabled={isRestricted}
                        className="w-5 h-5 mt-0.5 text-primary rounded disabled:cursor-not-allowed"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">
                          {med.medicineNameStrength.split('(')[0].trim()}
                        </p>
                        <div className="mt-1 space-y-1 text-sm text-gray-600">
                          <p>Active Ingredient: {med.activeIngredient}</p>
                          <p>CDA (Core/Priority/Saver): {med.cdaCore}</p>
                          <p>CDA (Executive/Comprehensive): {med.cdaExecutive}</p>
                          {med.planRestrictions && (
                            <p className="text-red-600 font-medium">{med.planRestrictions}</p>
                          )}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Selected Count */}
      {selectedMedications.length > 0 && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-medium">
            {selectedMedications.length} medication{selectedMedications.length !== 1 ? 's' : ''} selected
          </p>
        </div>
      )}

      {/* Chronic Registration Note */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Chronic Registration Note:
        </label>
        <textarea
          value={registrationNote}
          onChange={(e) => setRegistrationNote(e.target.value)}
          placeholder="Enter chronic medication registration note..."
          className="w-full h-32 px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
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
          disabled={selectedMedications.length === 0}
          className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Confirm Medication Selection & Continue
        </button>
      </div>
    </div>
  );
}

