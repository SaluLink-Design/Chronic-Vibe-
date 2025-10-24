# SaluLink Chronic Treatment App - Usage Guide

## Overview

The SaluLink Chronic Treatment App is a comprehensive clinical documentation tool built with Next.js 14, React 18, and TypeScript. It automates chronic disease treatment documentation aligned with South African medical scheme frameworks.

## Getting Started

### 1. Installation

```bash
# Install dependencies
npm install
```

### 2. Running the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Application Workflow

### Step 1: Clinical Note Input and Analysis

**Purpose**: Enter patient clinical notes and extract chronic conditions using ClinicalBERT simulation.

**How to use**:

1. Paste or type the patient's clinical note in the text area
2. Click "Analyse" to extract conditions (simulates ClinicalBERT using keyword matching)
3. Select the confirmed condition from extracted options
4. Click "Confirm Condition & Continue"

**Target Conditions**:

- Diabetes Insipidus
- Diabetes Mellitus Type 1
- Diabetes Mellitus Type 2

**Example Clinical Note**:

```
Patient presents with symptoms indicative of Diabetes Mellitus Type 2. 
Blood sugar levels are elevated at 15.2 mmol/L (fasting). Patient reports 
increased thirst and frequent urination over the past 6 months. BMI is 32.4.
```

---

### Step 2: ICD-10 Mapping via Authi 1.0

**Purpose**: Map the confirmed condition to appropriate ICD-10 codes.

**How to use**:

1. Review the confirmed condition displayed
2. Browse the auto-populated ICD-10 codes from the CONDITIONS dataset
3. Select all applicable ICD-10 codes (multiple selection allowed)
4. Click "Confirm ICD Codes & Continue"

**Features**:

- All ICD-10 codes are pre-mapped to conditions
- Select multiple codes for complex presentations
- Codes include full descriptions for accuracy

---

### Step 3: Treatment Protocol Generation

**Purpose**: Select diagnostic tests and ongoing management procedures.

**How to use**:

#### Diagnostic Basket

1. Review available diagnostic procedures
2. Check the procedures that were performed
3. Add documentation for each selected procedure:
   - **Note**: Enter findings or test results
   - **Image Upload**: Attach lab reports or scan images (placeholder)

#### Ongoing Management Basket

1. Review available ongoing management procedures
2. Select procedures for chronic management
3. Document each procedure with notes and images

**Features**:

- Procedures are automatically populated based on the confirmed condition
- Each procedure shows:
  - Description
  - Procedure/Test Code
  - Number of tests covered by medical scheme
- Documentation section per procedure ensures complete record-keeping

---

### Step 4: Medication Mapping and Selection

**Purpose**: Select chronic medications based on the patient's medical plan.

**How to use**:

1. **Select Medical Plan**:
   - KeyCare
   - Core
   - Priority
   - Saver
   - Executive
   - Comprehensive

2. **Browse Medications** (grouped by class):
   - Medications are automatically filtered based on selected plan
   - Restricted medications are greyed out and disabled
   - Each medication shows:
     - Medicine Name and Strength
     - Active Ingredient
     - Medicine Class
     - CDA (Chronic Drug Amount) for different plans
     - Plan restrictions (if any)

3. **Select Medications**:
   - Check all medications being prescribed
   - Multiple selections allowed

4. **Add Chronic Registration Note**:
   - Document the chronic medication registration
   - Include relevant clinical justification

5. Click "Confirm Medication Selection & Continue"

**Plan Restrictions**:

- Some medications show: "(Not available on KeyCare plans)"
- Some medications show: "(Only Executive and Comprehensive plans)"
- These are automatically enforced based on plan selection

---

### Step 5: Final Claim Documentation and Export

**Purpose**: Review complete case documentation and export for submission.

**How to use**:

1. **Review Summary**:
   - Clinical Note
   - Confirmed Condition
   - ICD-10 Codes
   - Diagnostic Basket (with documentation)
   - Ongoing Management Basket (with documentation)
   - Medications (with plan details)
   - Chronic Registration Note

2. **Actions**:
   - **Save Case**: Saves the case to local storage for later access
   - **Export as PDF**: Generates and downloads a comprehensive PDF document

**PDF Contents**:

- Complete case documentation
- All selected treatments with notes
- All medications with details
- Ready for medical scheme submission

---

## Case Management

### Saving Cases

Cases are automatically saved to browser localStorage when you click "Save Case" in Step 5. Each case includes:

- Unique Case ID
- Creation and update timestamps
- Complete workflow data
- Export status

### Viewing Saved Cases

1. Click "View Cases" in the sidebar or home screen
2. Browse all saved cases
3. Click "Open" to load a case back into the workflow
4. Click the trash icon to delete a case

### Case Management Features

- Cases sorted by most recent first
- Visual indicators for exported cases
- Quick preview of condition and clinical note
- Metadata: ICD codes count, medications count, last updated date

---

## Data Sources

The application uses three CSV datasets located in `/public/data/`:

1. **conditions.csv** (Endocrine CONDITIONS.csv)
   - Maps chronic conditions to ICD-10 codes
   - Fields: CHRONIC CONDITIONS, ICD-CODE, ICD-CODE Description

2. **treatment.csv** (Endocrine TREATMENT.csv)
   - Contains treatment protocols for each condition
   - Fields: CONDITION, DIAGNOSTIC BASKET, ONGOING MANAGEMENT BASKET

3. **medicine.csv** (Endocrine MEDICINE.csv)
   - Chronic medication formulary
   - Fields: CONDITION, MEDICINE CLASS, ACTIVE INGREDIENT, CDA amounts, Plan restrictions

---

## Technical Architecture

### Frontend Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

### Key Libraries

- **PapaParse**: CSV parsing
- **jsPDF**: PDF generation
- **localStorage**: Client-side case storage

### Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main application entry
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── Sidebar.tsx       # Navigation sidebar
│   ├── WorkflowSteps.tsx # Main workflow container
│   ├── CasesModal.tsx    # Case management modal
│   └── steps/
│       ├── Step1ClinicalNote.tsx
│       ├── Step2IcdMapping.tsx
│       ├── Step3TreatmentProtocol.tsx
│       ├── Step4Medication.tsx
│       └── Step5FinalClaim.tsx
├── lib/
│   ├── authi.ts          # Authi 1.0 logic (condition extraction, mapping)
│   ├── csvParser.ts      # CSV data parsing utilities
│   ├── pdfGenerator.ts   # PDF generation
│   └── storage.ts        # LocalStorage management
└── types/
    └── index.ts          # TypeScript type definitions
```

---

## Customization

### Adding New Conditions

1. Add condition data to `conditions.csv`
2. Add treatment protocols to `treatment.csv`
3. Add medications to `medicine.csv`
4. Update `TARGET_CONDITIONS` in `src/lib/authi.ts`

### Modifying Medical Plans

1. Update `MEDICAL_PLANS` array in `src/components/steps/Step4Medication.tsx`
2. Update plan filtering logic in `src/lib/authi.ts`

### Styling

- Tailwind configuration: `tailwind.config.js`
- Global styles: `src/app/globals.css`
- Component-level: Inline Tailwind classes

---

## Production Deployment

### Build for Production

```bash
npm run build
```

### Deployment Options

- **Vercel**: Recommended (native Next.js support)
- **Netlify**: Configure build command as `npm run build`
- **Docker**: Create Dockerfile with Node.js base image
- **Static Export**: Configure `next.config.js` for static export

### Environment Considerations

- CSV files are served from `/public/data/`
- localStorage is used for case management (client-side only)
- No backend API required for basic functionality

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Note**: localStorage must be enabled for case management features.

---

## Limitations & Future Enhancements

### Current Limitations

1. **ClinicalBERT**: Uses keyword-based simulation, not actual ML model
2. **Image Upload**: Placeholder functionality (not implemented)
3. **Medical Scheme Integration**: No direct submission to medical schemes
4. **Multi-user**: No user authentication or cloud sync

### Potential Enhancements

1. Integrate real ClinicalBERT API
2. Implement actual image upload and storage
3. Add cloud database for multi-device access
4. User authentication and role management
5. Direct medical scheme API integration
6. Advanced reporting and analytics
7. Multi-specialty support (beyond endocrine)
8. Mobile app version

---

## Troubleshooting

### CSV Data Not Loading

- Ensure CSV files are in `/public/data/`
- Check browser console for errors
- Verify CSV format matches expected structure

### Cases Not Saving

- Check if localStorage is enabled
- Clear browser cache and try again
- Check browser console for storage quota errors

### PDF Not Generating

- Ensure all required case data is present
- Check browser console for jsPDF errors
- Try a different browser

---

## Support

For issues, questions, or feature requests, contact the SaluLink development team.

**Version**: 1.0.0  
**Last Updated**: October 2025  
**License**: Proprietary - SaluLink Design
