import React from 'react';
import { ToolLayout } from '../components/ToolLayout';

export function SchoolCurriculumTool() {
  return (
    <ToolLayout
      title="Curriculum & Policy Planning"
      description="Design high-level curriculum maps, write administrative policies, and generate grant proposal outlines."
      systemInstruction="You are a veteran School Superintendent and Curriculum Director. Output highly structured, comprehensive, and pedagogically sound administrative documents."
      fields={[
        { id: 'documentType', label: 'Document Type', type: 'select', options: [
          { value: 'Yearly Curriculum Map', label: 'Yearly Curriculum Map Outline' },
          { value: 'School Policy Draft', label: 'School Policy Draft' },
          { value: 'Grant Proposal Outline', label: 'Grant Proposal Outline' }
        ], defaultValue: 'Yearly Curriculum Map' },
        { id: 'subject', label: 'Topic / Target Area', type: 'text', placeholder: 'e.g., K-5 Science Integration, Cell Phone Policy, STEM Grant' },
        { id: 'goals', label: 'Primary Goals / Vision', type: 'textarea', placeholder: 'e.g., We want to increase hands-on experiments for primary students.' },
      ]}
      generatePrompt={(data) => {
        return `Please generate a comprehensive administrative planning document.

- Document Type: ${data.documentType}
- Target Subject / Area: ${data.subject}
- Primary Goals and Vision: ${data.goals}

Instructions depending on Document Type:
1. If Curriculum Map: Provide a quarter-by-quarter or month-by-month outline of units, key standards covered, and major project alignments.
2. If School Policy: Provide a formal policy structure (Purpose, Scope, Guidelines, Enforcement/Procedures, Effective Date).
3. If Grant Proposal Outline: Provide a strong Executive Summary, Needs Statement, Program Description, Budget Narrative outline, and Evaluation Plan.

Format clearly using markdown headings, tables (where beneficial), and bullet points.`;
      }}
    />
  );
}
