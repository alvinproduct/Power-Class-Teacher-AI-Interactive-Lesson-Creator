import React from 'react';
import { ToolLayout } from '../components/ToolLayout';

export function SchoolCommsTool() {
  return (
    <ToolLayout
      title="Mass Communications"
      description="Draft professional, clear, and empathetic school-wide announcements, newsletters, or policy updates."
      systemInstruction="You are an expert school principal and public relations specialist. Draft highly professional, clear, empathetic, and organized communications."
      fields={[
        { id: 'audience', label: 'Target Audience', type: 'select', options: [
          { value: 'All Parents', label: 'All Parents & Guardians' },
          { value: 'All Staff', label: 'Teaching & Support Staff' },
          { value: 'Students', label: 'Student Body' },
          { value: 'Community', label: 'Local Community / Partners' }
        ], defaultValue: 'All Parents' },
        { id: 'topic', label: 'Main Topic / Subject', type: 'text', placeholder: 'e.g., Extreme Weather Closure, End of Year Newsletter' },
        { id: 'keyPoints', label: 'Key Points to Include', type: 'textarea', placeholder: 'e.g., - School will close early at 1 PM\n- Buses will run normally but earlier\n- After-school activities are cancelled' },
        { id: 'tone', label: 'Tone', type: 'select', options: [
          { value: 'Urgent & Clear', label: 'Urgent & Clear (Emergencies)' },
          { value: 'Warm & Celebratory', label: 'Warm & Celebratory' },
          { value: 'Professional & Policy-driven', label: 'Professional & Policy-driven' }
        ], defaultValue: 'Professional & Policy-driven' }
      ]}
      generatePrompt={(data) => {
        return `Please write a school-wide communication artifact based on the following context:

- Target Audience: ${data.audience}
- Topic: ${data.topic}
- Tone: ${data.tone}

Key Details to include:
${data.keyPoints}

Instructions:
- Write a compelling Subject Line.
- Use clear formatting, bullet points where necessary, and ensure maximum clarity for the audience.
- If the tone is urgent, prioritize safety information first.
- End with an appropriate sign-off placeholder (e.g., "[School Administration]").
`;
      }}
    />
  );
}
