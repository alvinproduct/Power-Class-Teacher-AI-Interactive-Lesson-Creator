import React from 'react';
import { ToolLayout } from '../components/ToolLayout';

export function LessonPlannerTool() {
  return (
    <ToolLayout
      title="Lesson Planner"
      description="Create comprehensive, structured lesson plans in seconds. Tailored to your subject, grade level, and specific objectives."
      systemInstruction="You are an expert master teacher and curriculum developer. Produce a structured, highly engaging, and pedagogically sound lesson plan."
      fields={[
        { id: 'grade', label: 'Grade Level', type: 'text', placeholder: 'e.g., 5th Grade, High School Biology' },
        { id: 'subject', label: 'Subject / Topic', type: 'text', placeholder: 'e.g., Fractions, The Water Cycle, World War II' },
        { id: 'duration', label: 'Duration (minutes)', type: 'select', options: [
          { value: '30', label: '30 minutes' },
          { value: '45', label: '45 minutes' },
          { value: '60', label: '60 minutes' },
          { value: '90', label: '90 minutes (Block)' }
        ], defaultValue: '45' },
        { id: 'objective', label: 'Learning Objective', type: 'textarea', placeholder: 'Students will be able to...' },
        { id: 'differentiation', label: 'Differentiation Needs (Optional)', type: 'textarea', placeholder: 'e.g., ELL students, ADHD, advanced learners' }
      ]}
      generatePrompt={(data) => {
        return `Please generate a detailed lesson plan based on the following:
  
- Grade Level: ${data.grade}
- Subject/Topic: ${data.subject}
- Duration: ${data.duration} minutes
- Learning Objective: ${data.objective}
- Differentiation Needs: ${data.differentiation || 'None specified'}

Include the following sections:
1. Title and Overview
2. Materials Needed
3. Introduction / Hook (approx. 10-15% of time)
4. Direct Instruction / I Do (approx. 25% of time)
5. Guided Practice / We Do (approx. 25% of time)
6. Independent Practice / You Do (approx. 25% of time)
7. Assessment / Closure (approx. 10-15% of time)
${data.differentiation ? '8. Specific Differentiation Strategies for the noted needs' : ''}

Format using markdown headings, bullet points, and bold text for clarity. Make the activities engaging and practical.`;
      }}
    />
  );
}
