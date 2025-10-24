# 🚀 SaluLink Chronic Treatment App - Quick Start

## Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# Navigate to http://localhost:3000
```

## Quick Test Workflow

### 1️⃣ Create New Case

- Click "New Case" button on home screen

### 2️⃣ Enter Clinical Note

Paste this sample note:

```
Patient presents with symptoms indicative of Diabetes Mellitus Type 2. 
Blood sugar levels are elevated at 15.2 mmol/L (fasting). Patient reports 
increased thirst and frequent urination over the past 6 months. BMI is 32.4. 
HbA1c is 9.2%. Patient has no history of Type 1 diabetes or ketoacidosis.
```

- Click "Analyse"
- Select "Diabetes Mellitus Type 2"
- Click "Confirm Condition & Continue"

### 3️⃣ Select ICD-10 Codes

- Browse the list of ICD-10 codes
- Select at least: `E11.9` (Non-insulin-dependent diabetes mellitus without complications)
- Select additional codes as appropriate
- Click "Confirm ICD Codes & Continue"

### 4️⃣ Select Treatment Protocols

**Diagnostic Basket:**

- Select: "ECG – Electrocardiogram"
- Select: "Glucose – random/fasting"
- Add documentation notes for each

**Ongoing Management Basket:**

- Select: "HbA1c"
- Select: "Urine analysis (dipstick)"
- Add documentation notes
- Click "Confirm Treatment Selection & Continue"

### 5️⃣ Select Medications

- Choose a medical plan: e.g., "Saver"
- Browse medications under "Anti-diabetic agents: Biguanides"
- Select: "Diaphage 500mg"
- Add chronic registration note
- Click "Confirm Medication Selection & Continue"

### 6️⃣ Export Documentation

- Review complete case summary
- Click "Save Case" (saves to browser)
- Click "Export as PDF" (downloads PDF)

## 🎯 Key Features

✅ **5-Step Workflow**: Guided process from note to export  
✅ **Authi 1.0 Integration**: Automated ICD-10 and treatment mapping  
✅ **Plan-Based Filtering**: Medications filtered by medical scheme  
✅ **Case Management**: Save and retrieve cases from browser storage  
✅ **PDF Export**: Professional documentation ready for submission  

## 📁 Project Structure

```
/public/data/          # CSV data files
/src/app/              # Next.js pages
/src/components/       # React components
  /steps/              # Workflow step components
/src/lib/              # Utility functions
/src/types/            # TypeScript types
```

## 🛠 Tech Stack

- **Framework**: Next.js 14 + React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data**: PapaParse (CSV)
- **Export**: jsPDF

## 📚 Full Documentation

See [USAGE_GUIDE.md](./USAGE_GUIDE.md) for comprehensive documentation.

## 🐛 Troubleshooting

**Issue**: CSV data not loading  
**Fix**: Ensure files exist in `/public/data/` directory

**Issue**: Cases not saving  
**Fix**: Enable localStorage in browser settings

**Issue**: PDF not downloading  
**Fix**: Check browser download permissions

## 📞 Support

For questions or issues, refer to the complete USAGE_GUIDE.md or contact the development team.

---

**Version**: 1.0.0  
**License**: Proprietary - SaluLink Design
