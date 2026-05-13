import axios from 'axios';
import { logger } from '../utils/logger.js';
import { generatePrompt } from '../prompts/prompts.js';

export class AIService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.model = process.env.OPENAI_MODEL || 'gpt-4';
    this.baseURL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  async generateTestCases(requirement, type = 'FUNCTIONAL_TEST_CASE') {
    try {
      const prompt = generatePrompt(type, requirement);
      
      logger.info('Calling OpenAI API for test case generation', { type });

      const response = await this.client.post('/chat/completions', {
        model: this.model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert QA automation engineer specializing in test case generation from requirements.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 4000,
      });

      const content = response.data.choices[0].message.content;
      const testCases = this.parseResponse(content);

      logger.info('Test cases generated successfully', { count: testCases.length });
      return testCases;
    } catch (error) {
      logger.error('Error generating test cases', error.message);
      throw error;
    }
  }

  async analyzeRequirement(requirement) {
    try {
      const prompt = `Analyze the following requirement and identify:
1. User roles involved
2. Business rules
3. Validation rules
4. Workflow conditions
5. Security/Authorization scenarios

Requirement: ${requirement}

Return as JSON object with keys: userRoles, businessRules, validations, workflowConditions, securityScenarios
Each value should be an array of strings.`;

      const response = await this.client.post('/chat/completions', {
        model: this.model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert requirement analyst.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.5,
        max_tokens: 2000,
      });

      const content = response.data.choices[0].message.content;
      const analysis = this.parseResponse(content);

      logger.info('Requirement analysis completed');
      return analysis;
    } catch (error) {
      logger.error('Error analyzing requirement', error.message);
      throw error;
    }
  }

  async detectDuplicates(testCases) {
    try {
      const prompt = `Analyze the following test cases and identify duplicates or very similar test cases.
      
Test Cases: ${JSON.stringify(testCases, null, 2)}

Return as JSON array with objects containing:
- originalIndex: index of the original test case
- duplicateIndex: index of the duplicate
- similarity: score from 0-100
- reason: why they are similar`;

      const response = await this.client.post('/chat/completions', {
        model: this.model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert at identifying duplicate test cases.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 2000,
      });

      const content = response.data.choices[0].message.content;
      const duplicates = this.parseResponse(content);

      logger.info('Duplicate detection completed');
      return duplicates;
    } catch (error) {
      logger.error('Error detecting duplicates', error.message);
      return [];
    }
  }

  parseResponse(content) {
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/);
      const jsonString = jsonMatch ? jsonMatch[1] : content;
      
      // Parse the JSON
      const parsed = JSON.parse(jsonString);
      
      // Ensure it's an array
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch (error) {
      logger.error('Error parsing AI response', error.message);
      throw new Error('Failed to parse AI response as JSON');
    }
  }
}

export const aiService = new AIService();
