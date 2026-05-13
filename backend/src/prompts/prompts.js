export const PROMPTS = {
  FUNCTIONAL_TEST_CASE: `You are an expert QA automation engineer. Analyze the following requirement and generate comprehensive functional test cases.

Requirement: {requirement}

Generate test cases in the following JSON format:
[
  {
    "testCaseId": "TC_XXX",
    "title": "Clear and descriptive test case title",
    "module": "Module name",
    "type": "Functional",
    "scenarioType": "Positive|Negative|Edge Case|Boundary",
    "priority": "Critical|High|Medium|Low",
    "preconditions": ["Precondition 1", "Precondition 2"],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Action to perform",
        "expectedResult": "Expected result of this action"
      }
    ],
    "testData": "Specific test data values",
    "expectedResult": "Final expected result",
    "tags": ["tag1", "tag2"]
  }
]

Requirements:
1. Generate at least 5-8 test cases covering positive, negative, and edge cases
2. Include authorization and validation scenarios
3. Each test case must be independent and executable
4. Use clear, professional language
5. Ensure test data is realistic and covers boundaries
6. Return ONLY valid JSON array, no markdown or extra text`,

  API_TEST_CASE: `You are an expert API testing specialist. Analyze the following API specification and generate comprehensive API test cases.

API Specification: {requirement}

Generate test cases in the following JSON format:
[
  {
    "testCaseId": "API_TC_XXX",
    "title": "Clear API test case title",
    "module": "API",
    "type": "API",
    "scenarioType": "Positive|Negative|Edge Case|Authorization|Validation",
    "priority": "Critical|High|Medium|Low",
    "preconditions": ["Setup data in database", "Get valid auth token"],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Call API with specific parameters",
        "expectedResult": "Verify response status and data"
      }
    ],
    "apiDetails": {
      "method": "GET|POST|PUT|DELETE|PATCH",
      "endpoint": "/api/endpoint",
      "headers": {"Content-Type": "application/json", "Authorization": "Bearer token"},
      "requestBody": {"field": "value"},
      "expectedStatusCode": 200,
      "expectedResponse": {"field": "value"}
    },
    "expectedResult": "Status code 200 with valid JSON response",
    "tags": ["api", "integration"]
  }
]

Requirements:
1. Generate test cases for all HTTP methods used
2. Cover success scenarios (200, 201, 204)
3. Cover error scenarios (400, 401, 403, 404, 500)
4. Include edge cases and boundary testing
5. Test authorization and authentication scenarios
6. Validate response structure and data types
7. Return ONLY valid JSON array, no markdown or extra text`,

  EDGE_CASE_ANALYSIS: `You are an expert QA analyst specializing in edge case identification. Analyze the following requirement and identify potential edge cases and missing test scenarios.

Requirement: {requirement}

Provide analysis in the following JSON format:
{
  "identifiedEdgeCases": [
    {
      "description": "Description of the edge case",
      "testCaseId": "TC_EDGE_XXX",
      "title": "Edge case title",
      "priority": "Critical|High|Medium|Low",
      "riskLevel": "High|Medium|Low"
    }
  ],
  "missingScenarios": [
    {
      "description": "Missing test scenario",
      "type": "Performance|Security|Usability|Integration",
      "recommendation": "Recommendation for testing this scenario"
    }
  ],
  "riskAnalysis": {
    "highRiskAreas": ["Area 1", "Area 2"],
    "missingValidations": ["Validation 1", "Validation 2"],
    "unclearRequirements": ["Requirement 1", "Requirement 2"]
  }
}

Return ONLY valid JSON, no markdown or extra text`,

  SECURITY_SCENARIO: `You are a security testing expert. Analyze the following requirement and generate security-focused test cases.

Requirement: {requirement}

Generate security test cases covering:
1. Authentication bypass attempts
2. Authorization vulnerabilities
3. Input validation and injection attacks
4. Data encryption and protection
5. Rate limiting and abuse prevention
6. Session management issues

Return as JSON array with the same format as functional test cases but with scenarioType as "Authorization" or "Security".
Focus on OWASP Top 10 vulnerabilities and API security best practices.
Return ONLY valid JSON array, no markdown or extra text`,

  ACCEPTANCE_CRITERIA_ANALYSIS: `You are a QA lead analyzing acceptance criteria. Extract and structure the following acceptance criteria into executable test cases.

Acceptance Criteria: {requirement}

Generate test cases that directly map to each acceptance criterion.
Each test case should verify one specific criterion.
Return as JSON array in the standard test case format.
Return ONLY valid JSON array, no markdown or extra text`,
};

export const generatePrompt = (promptType, requirement) => {
  const template = PROMPTS[promptType] || PROMPTS.FUNCTIONAL_TEST_CASE;
  return template.replace('{requirement}', requirement);
};
