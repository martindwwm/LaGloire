import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { evaluatePasswordStrength, validateStrongPassword } from '../src/utils/passwordPolicy.js';

describe('passwordPolicy', () => {
  it('accepts a strong password with all required character classes', () => {
    const res = evaluatePasswordStrength('K7!mR9#vP2@xQ', {
      email: 'gladis@example.com',
      fullName: 'Gladis Martin',
    });

    assert.equal(res.isValid, true);
    assert.equal(res.score, 4);
    assert.equal(res.level, 'strong');
    assert.deepEqual(res.violations, []);
  });

  it('rejects short, common, repeated, or personal-info passwords', () => {
    const shortRes = evaluatePasswordStrength('Ab1!');
    assert.equal(shortRes.isValid, false);
    assert.ok(shortRes.violations.includes('too_short'));

    const commonRes = evaluatePasswordStrength('LaGloire2026!');
    assert.equal(commonRes.isValid, false);
    assert.ok(commonRes.violations.includes('too_common'));

    const personalRes = evaluatePasswordStrength('Gladis#94!XkM', {
      email: 'gladis@example.com',
      fullName: 'Gladis Martin',
    });
    assert.equal(personalRes.isValid, false);
    assert.ok(personalRes.violations.includes('contains_personal_info'));

    const repeatedRes = evaluatePasswordStrength('Aaaa1!Bcdefgh');
    assert.equal(repeatedRes.isValid, false);
    assert.ok(repeatedRes.violations.includes('repeated_characters'));
  });

  it('returns translated violation key for react-hook-form validation', () => {
    const t = (key) => key;
    assert.equal(validateStrongPassword('weak', t), 'passwordPolicy.violations.too_short');
    assert.equal(validateStrongPassword('K7!mR9#vP2@xQ', t), true);
  });
});
