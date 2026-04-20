import React from 'react';
import { ToolLayout } from '../components/ToolLayout';

export function VocabularyTool() {
  return (
    <ToolLayout
      title="Vocabulary & Literacy"
      description="Generate comprehensive vocabulary lists complete with phonetics, origins, and example sentences."
      systemInstruction="You are an expert linguist and literacy teacher. Provide clear, accurate, and age-appropriate vocabulary resources."
      fields={[
        { id: 'grade', label: 'Grade Level / Age', type: 'text', placeholder: 'e.g., 6th Grade, ESL Beginners' },
        { id: 'topic', label: 'Theme or Words list', type: 'textarea', placeholder: 'e.g., "Ecosystems" or a comma separated list of words like "photosynthesis, biome, habitat"' },
        { id: 'format', label: 'Output Format', type: 'select', options: [
          { value: 'Detailed List', label: 'Detailed List (Phonetics, Origin, Meaning, Example)' },
          { value: 'Matching Quiz', label: 'Matching Quiz Worksheet' },
          { value: 'Semantic Mind Map Outline', label: 'Semantic Mind Map Outline' }
        ], defaultValue: 'Detailed List' }
      ]}
      generatePrompt={(data) => {
        return `Please generate vocabulary resources based on the following:
  
- Target Audience: ${data.grade}
- Theme / Word List: ${data.topic}
- Desired Format: ${data.format}

If "Detailed List":
For each word, provide:
1. The Word (bold)
2. Part of Speech
3. Phonetic spelling
4. Simple Definition suitable for the age group
5. Word Origin (Etymology brief)
6. Example Sentence

If "Matching Quiz":
Provide two columns (as a markdown table or numbered/lettered lists) that students can use to match words to definitions. Provide the Answer Key at the bottom.

If "Semantic Mind Map Outline":
Organize the vocabulary into a text-based tree or nested bullet outline to show how the roots, prefixes, suffixes, meanings, and related concepts connect.

Format using markdown.`;
      }}
    />
  );
}
