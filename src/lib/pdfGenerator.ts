import jsPDF from 'jspdf';
import { CaseData } from '@/types';

export const generatePDF = (caseData: CaseData): jsPDF => {
  const doc = new jsPDF();
  let yPosition = 20;
  const lineHeight = 7;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;
  
  // Helper to add new page if needed
  const checkAddPage = () => {
    if (yPosition > pageHeight - margin) {
      doc.addPage();
      yPosition = 20;
    }
  };
  
  // Title
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('SaluLink Chronic Treatment Documentation', 20, yPosition);
  yPosition += lineHeight * 2;
  
  // Case Info
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Case ID: ${caseData.id}`, 20, yPosition);
  yPosition += lineHeight;
  doc.text(`Date: ${new Date(caseData.createdAt).toLocaleDateString()}`, 20, yPosition);
  yPosition += lineHeight * 2;
  
  // Clinical Note
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Clinical Note:', 20, yPosition);
  yPosition += lineHeight;
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const noteLines = doc.splitTextToSize(caseData.clinicalNote, 170);
  noteLines.forEach((line: string) => {
    checkAddPage();
    doc.text(line, 20, yPosition);
    yPosition += lineHeight;
  });
  yPosition += lineHeight;
  
  // Confirmed Condition
  checkAddPage();
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Confirmed Condition:', 20, yPosition);
  yPosition += lineHeight;
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(caseData.confirmedCondition, 20, yPosition);
  yPosition += lineHeight * 2;
  
  // ICD-10 Codes
  checkAddPage();
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('ICD-10 Codes:', 20, yPosition);
  yPosition += lineHeight;
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  caseData.selectedIcdCodes.forEach((icd) => {
    checkAddPage();
    doc.text(`${icd.icdCode}: ${icd.icdDescription}`, 20, yPosition);
    yPosition += lineHeight;
  });
  yPosition += lineHeight;
  
  // Diagnostic Basket
  if (caseData.selectedDiagnosticProcedures.length > 0) {
    checkAddPage();
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Diagnostic Basket:', 20, yPosition);
    yPosition += lineHeight;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    caseData.selectedDiagnosticProcedures.forEach((proc) => {
      checkAddPage();
      doc.text(`• ${proc.description} (Code: ${proc.code}, Coverage: ${proc.numberCovered})`, 25, yPosition);
      yPosition += lineHeight;
      
      if (proc.documentation?.note) {
        const noteLines = doc.splitTextToSize(`  Note: ${proc.documentation.note}`, 165);
        noteLines.forEach((line: string) => {
          checkAddPage();
          doc.text(line, 30, yPosition);
          yPosition += lineHeight;
        });
      }
    });
    yPosition += lineHeight;
  }
  
  // Ongoing Management Basket
  if (caseData.selectedOngoingProcedures.length > 0) {
    checkAddPage();
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Ongoing Management Basket:', 20, yPosition);
    yPosition += lineHeight;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    caseData.selectedOngoingProcedures.forEach((proc) => {
      checkAddPage();
      doc.text(`• ${proc.description} (Code: ${proc.code}, Coverage: ${proc.numberCovered})`, 25, yPosition);
      yPosition += lineHeight;
      
      if (proc.documentation?.note) {
        const noteLines = doc.splitTextToSize(`  Note: ${proc.documentation.note}`, 165);
        noteLines.forEach((line: string) => {
          checkAddPage();
          doc.text(line, 30, yPosition);
          yPosition += lineHeight;
        });
      }
    });
    yPosition += lineHeight;
  }
  
  // Medications
  if (caseData.selectedMedications.length > 0) {
    checkAddPage();
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Medications:', 20, yPosition);
    yPosition += lineHeight;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    if (caseData.selectedPlan) {
      doc.text(`Plan: ${caseData.selectedPlan}`, 20, yPosition);
      yPosition += lineHeight * 1.5;
    }
    
    caseData.selectedMedications.forEach((med) => {
      checkAddPage();
      doc.text(`• ${med.medicineNameStrength}`, 25, yPosition);
      yPosition += lineHeight;
      doc.text(`  Class: ${med.medicineClass}`, 30, yPosition);
      yPosition += lineHeight;
      doc.text(`  Active Ingredient: ${med.activeIngredient}`, 30, yPosition);
      yPosition += lineHeight;
      doc.text(`  CDA (Core/Priority/Saver): ${med.cdaCore}`, 30, yPosition);
      yPosition += lineHeight;
      yPosition += lineHeight * 0.5;
    });
    yPosition += lineHeight;
  }
  
  // Chronic Registration Note
  if (caseData.chronicRegistrationNote) {
    checkAddPage();
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Chronic Registration Note:', 20, yPosition);
    yPosition += lineHeight;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const regNoteLines = doc.splitTextToSize(caseData.chronicRegistrationNote, 170);
    regNoteLines.forEach((line: string) => {
      checkAddPage();
      doc.text(line, 20, yPosition);
      yPosition += lineHeight;
    });
  }
  
  return doc;
};

export const downloadPDF = (caseData: CaseData): void => {
  const doc = generatePDF(caseData);
  doc.save(`SaluLink_Case_${caseData.id}_${new Date().toISOString().split('T')[0]}.pdf`);
};

