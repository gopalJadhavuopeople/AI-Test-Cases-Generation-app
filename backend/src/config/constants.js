export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  USER: 'user',
};

export const TEST_CASE_PRIORITY = {
  CRITICAL: 'Critical',
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low',
};

export const TEST_CASE_TYPE = {
  FUNCTIONAL: 'Functional',
  API: 'API',
  INTEGRATION: 'Integration',
  PERFORMANCE: 'Performance',
  SECURITY: 'Security',
  E2E: 'E2E',
};

export const SCENARIO_TYPE = {
  POSITIVE: 'Positive',
  NEGATIVE: 'Negative',
  EDGE_CASE: 'Edge Case',
  BOUNDARY: 'Boundary',
  AUTHORIZATION: 'Authorization',
  VALIDATION: 'Validation',
};

export const REQUIREMENT_TYPE = {
  USER_STORY: 'User Story',
  DOCUMENT: 'Document',
  PLAIN_TEXT: 'Plain Text',
  API_SPEC: 'API Specification',
  ACCEPTANCE_CRITERIA: 'Acceptance Criteria',
};

export const EXPORT_FORMAT = {
  EXCEL: 'excel',
  CSV: 'csv',
  PDF: 'pdf',
  JSON: 'json',
};
