import React from 'react';
import { ToolLayout } from '../components/ToolLayout';

export function ClassroomManagementTool() {
  return (
    <ToolLayout
      title="Classroom Management & Comms"
      description="Draft parent emails, generate report card comments, and develop personalized behavior/motivation strategies."
      systemInstruction="You are an expert school counselor and master teacher. Provide empathetic, professional, and actionable advice and communications."
      fields={[
        { id: 'task', label: 'Action Needed', type: 'select', options: [
          { value: 'Draft Parent Email', label: 'Draft a Parent Email' },
          { value: 'Report Card Comments', label: 'Generate Report Card Comments' },
          { value: 'Behavior Strategy', label: 'Behavior/Motivation Intervention Plan' }
        ], defaultValue: 'Draft Parent Email' },
        { id: 'student', label: 'Student Profile / Name (Optional)', type: 'text', placeholder: 'e.g., Alex (Prefers hands-on, struggles with focus)' },
        { id: 'situation', label: 'Describe the Situation', type: 'textarea', placeholder: 'e.g., Alex has been talking during direct instruction and not completing his homework. However, he is very creative in group projects.' },
        { id: 'tone', label: 'Desired Tone', type: 'select', options: [
          { value: 'Professional and Supportive', label: 'Professional and Supportive' },
          { value: 'Firm but Fair', label: 'Firm but Fair' },
          { value: 'Encouraging and Positive', label: 'Encouraging and Positive' }
        ], defaultValue: 'Professional and Supportive' }
      ]}
      generatePrompt={(data) => {
        return `Please assist with a classroom management task based on the following:
  
- Task: ${data.task}
- Student Profile: ${data.student || 'General Student'}
- Situation: ${data.situation}
- Tone: ${data.tone}

If "Draft Parent Email":
Write a complete, ready-to-send email to the parents. Include a subject line. Ensure the tone matches the request. Use the "Feedback Sandwich" method if addressing behavioral/academic concerns.

If "Report Card Comments":
Provide 3-5 options for report card comments that address the situation described. Keep them concise and professional.

If "Behavior Strategy":
Provide a step-by-step intervention or motivation plan. Include specific actions the teacher can take, possible accommodations, and how to measure success.

Format using clear markdown headings and bullet points.`;
      }}
    />
  );
}
