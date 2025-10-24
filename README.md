# SaluLink Chronic Treatment App

A clinical documentation and treatment management tool designed for doctors and specialist teams managing chronic disease patients within South African medical scheme frameworks.

## Features

- **Clinical Note Analysis**: Powered by ClinicalBERT for semantic extraction of chronic conditions
- **Authi 1.0 Integration**: Automated ICD-10 mapping, treatment protocols, and medication formulary matching
- **5-Step Workflow**:
  1. Clinical Note Input and Analysis
  2. ICD-10 Mapping
  3. Treatment Protocol Generation (Diagnostic & Ongoing Management)
  4. Medication Mapping and Selection
  5. Final Claim Documentation and Export
- **Case Management**: Save, view, and manage multiple chronic treatment cases
- **Medical Scheme Compliance**: Aligned with PMB (Prescribed Minimum Benefit) requirements

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Data Processing**: PapaParse (CSV parsing)
- **PDF Export**: jsPDF
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/              # Next.js app directory
├── components/       # React components
├── lib/              # Utility functions
├── types/            # TypeScript types
└── data/             # CSV data files
```

## License

Proprietary - SaluLink Design

