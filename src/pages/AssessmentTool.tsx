import React from 'react';
import { ToolLayout } from '../components/ToolLayout';

export function AssessmentTool() {
  return (
    <ToolLayout
      title="Assessment & Quiz Builder"
      description="Generate quizzes, exams, and grading rubrics. Perfect for formative or summative assessments."
      systemInstruction="You are an expert educational assessor. Create clear, accurate, and age-appropriate assessment questions and rubrics."
      fields={[
        { id: 'grade', label: 'Grade Level', type: 'text', placeholder: 'e.g., 8th Grade History' },
        { id: 'topic', label: 'Topic / Standard', type: 'text', placeholder: 'e.g., Causes of the American Revolution' },
        { id: 'type', label: 'Assessment Type', type: 'select', options: [
          { value: 'Multiple Choice Quiz', label: 'Multiple Choice Quiz' },
          { value: 'Short Answer Exam', label: 'Short Answer Exam' },
          { value: 'Mix (MCQ & Short Answer)', label: 'Mixed Format' },
          { value: 'Project Rubric', label: 'Grading Rubric for Project' },
          { value: 'Worksheet', label: 'Printable Worksheet Practice' }
        ], defaultValue: 'Multiple Choice Quiz' },
        { id: 'count', label: 'Number of Questions (if applicable)', type: 'text', placeholder: 'e.g., 10', defaultValue: '10' },
        { id: 'details', label: 'Additional Details', type: 'textarea', placeholder: 'e.g., Include an answer key at the bottom. Focus on critical thinking.' }
      ]}
      generatePrompt={(data) => {
        return `Please generate an assessment based on the following parameters:
  
- Grade Level: ${data.grade}
- Topic: ${data.topic}
- Assessment Type: ${data.type}
- Number of Questions (if applicable): ${data.count}
- Additional Details: ${data.details || 'None specified'}

If this is a Quiz, Exam, or Worksheet:
- Structure the document clearly so it can be printed and handed to students.
- Leave space for students to write their name and date at the top.
- Number the questions clearly.
- ALWAYS include a separate "Teacher Answer Key" section at the very end of the document.

If this is a Grading Rubric:
- Provide a clear, tabular rubric using markdown tables.
- Define categories (e.g., Content, Organization, Mechanics) and scales (e.g., 1-4 points) with descriptive criteria.

Use markdown formatting.`;
      }}
    />
  );
}
