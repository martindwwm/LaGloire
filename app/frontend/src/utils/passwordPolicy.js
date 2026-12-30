export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 128;

const COMMON_PASSWORDS = new Set([
  'password',
  'motdepasse',
  'azerty',
  'qwerty',
  'admin',
  'welcome',
  'bienvenue',
  'iloveyou',
  'jetaime',
  'soleil',
  'dragon',
  'football',
  'monkey',
  'letmein',
  'abc123',
  'lagloire',
  'jesus',
  'dieu',
  'amen',
  'sunshine',
  'princess',
  'master',
]);

function normalizeText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function containsPersonalFragment(password, { email = '', fullName = '' } = {}) {
  const normalizedPassword = normalizeText(password);
  if (!normalizedPassword) return false;

  const emailLocal = String(email || '').split('@')[0] || '';
  const rawTokens = `${fullName} ${emailLocal}`
    .split(/[\s@._\-+]+/)
    .map(normalizeText)
    .filter((token) => token.length >= 3);

  return rawTokens.some((token) => normalizedPassword.includes(token));
}

function isCommonPassword(password) {
  const normalized = normalizeText(password).replace(/[\d\W_]+$/g, '');
  return Boolean(normalized) && COMMON_PASSWORDS.has(normalized);
}

/**
 * Évalue en temps réel la robustesse d'un mot de passe selon les mêmes règles
 * que `App\Security\Password\PasswordPolicy` côté backend.
 */
export function evaluatePasswordStrength(password = '', context = {}) {
  const value = String(password || '');
  const length = Array.from(value).length;

  const rules = [
    { id: 'too_short', passed: length >= MIN_PASSWORD_LENGTH },
    { id: 'missing_lowercase', passed: /\p{Ll}/u.test(value) },
    { id: 'missing_uppercase', passed: /\p{Lu}/u.test(value) },
    { id: 'missing_digit', passed: /\d/.test(value) },
    { id: 'missing_symbol', passed: /[^\p{L}\d\s]/u.test(value) },
  ];

  const extraChecks = [
    { id: 'too_long', passed: length <= MAX_PASSWORD_LENGTH },
    { id: 'repeated_characters', passed: !/(.)\1{2,}/u.test(value) },
    { id: 'contains_personal_info', passed: !containsPersonalFragment(value, context) },
    { id: 'too_common', passed: !isCommonPassword(value) },
  ];

  const violations = [...rules, ...extraChecks]
    .filter((rule) => !rule.passed)
    .map((rule) => rule.id);

  const passedCoreCount = rules.filter((r) => r.passed).length;
  const hasExtraViolation = extraChecks.some((r) => !r.passed);

  let score = 0;
  if (length > 0) {
    if (passedCoreCount <= 2) score = 1;
    else if (passedCoreCount === 3) score = 2;
    else if (passedCoreCount === 4 || hasExtraViolation) score = 3;
    else score = 4;
  }

  const levels = ['empty', 'weak', 'fair', 'good', 'strong'];

  return {
    isValid: length > 0 && violations.length === 0,
    score,
    level: levels[score],
    rules,
    extraViolations: extraChecks.filter((r) => !r.passed).map((r) => r.id),
    violations,
  };
}

/**
 * Fonction de validation compatible `react-hook-form` et formulaires contrôlés.
 */
export function validateStrongPassword(password, t, context = {}) {
  const result = evaluatePasswordStrength(password, context);
  if (result.isValid) return true;

  const firstViolation = result.violations[0] || 'too_short';
  return t(`passwordPolicy.violations.${firstViolation}`);
}
