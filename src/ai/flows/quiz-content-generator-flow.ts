'use server';
/**
 * @fileOverview An AI agent for generating quiz questions and multiple-choice options.
 *
 * - generateQuizContent - A function that generates quiz content based on a topic and optional keywords.
 * - GenerateQuizContentInput - The input type for the generateQuizContent function.
 * - GenerateQuizContentOutput - The return type for the generateQuizContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizQuestionSchema = z.object({
  question: z.string().describe('The quiz question text.'),
  options: z
    .array(z.string())
    .min(2)
    .max(5)
    .describe('An array of multiple-choice answer options (2-5 options).'),
  correctAnswer: z
    .string()
    .describe('The correct answer, which must be one of the provided options.'),
  explanation: z
    .string()
    .optional()
    .describe('An optional explanation for the correct answer.'),
});

const GenerateQuizContentInputSchema = z.object({
  topic: z.string().describe('The main topic for which to generate quiz questions.'),
  keywords: z
    .array(z.string())
    .optional()
    .describe('Optional keywords to guide question generation.'),
  numberOfQuestions: z
    .number()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of quiz questions to generate (1-10).'),
});
export type GenerateQuizContentInput = z.infer<typeof GenerateQuizContentInputSchema>;

const GenerateQuizContentOutputSchema = z.array(QuizQuestionSchema);
export type GenerateQuizContentOutput = z.infer<typeof GenerateQuizContentOutputSchema>;

export async function generateQuizContent(
  input: GenerateQuizContentInput
): Promise<GenerateQuizContentOutput> {
  return generateQuizContentFlow(input);
}

const generateQuizContentPrompt = ai.definePrompt({
  name: 'generateQuizContentPrompt',
  input: {schema: GenerateQuizContentInputSchema},
  output: {schema: GenerateQuizContentOutputSchema},
  prompt: `You are an AI assistant specialized in generating quiz questions. Your task is to create multiple-choice quiz questions based on the provided topic and keywords. Each question should have between 2 and 5 options, and one of these options must be the correct answer. Also provide a brief explanation for the correct answer.

Generate {{numberOfQuestions}} multiple-choice quiz questions about the following topic: "{{topic}}".

{{#if keywords}}
  Focus on these keywords: {{#each keywords}} "{{this}}"{{#unless @last}},{{/unless}}{{/each}}.
{{/if}}

For each question:
1. Provide the question text.
2. Provide 2 to 5 distinct answer options.
3. Clearly indicate which of the options is the correct answer. The correct answer must be identical to one of the provided options.
4. Provide a brief explanation for the correct answer.

Ensure the output is a JSON array of objects, strictly adhering to the following schema:
${JSON.stringify(GenerateQuizContentOutputSchema.jsonSchema(), null, 2)}`,
});

const generateQuizContentFlow = ai.defineFlow(
  {
    name: 'generateQuizContentFlow',
    inputSchema: GenerateQuizContentInputSchema,
    outputSchema: GenerateQuizContentOutputSchema,
  },
  async input => {
    const {output} = await generateQuizContentPrompt(input);
    if (!output) {
      throw new Error('Failed to generate quiz content.');
    }
    return output;
  }
);
