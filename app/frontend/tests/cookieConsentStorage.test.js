import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  cookieConsentStorage,
} from '../src/utils/cookieConsentStorage.js';

function installMockWindow() {
  const store = new Map();
  const dispatched = [];

  globalThis.CustomEvent = class CustomEvent {
    constructor(type, init = {}) {
      this.type = type;
      this.detail = init.detail;
    }
  };

  globalThis.window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
    dispatchEvent: (event) => dispatched.push(event),
  };

  return { store, dispatched };
}

describe('cookieConsentStorage', () => {
  let env;

  beforeEach(() => {
    env = installMockWindow();
  });

  it('returns null before any user choice and always allows necessary cookies', () => {
    assert.equal(cookieConsentStorage.get(), null);
    assert.equal(cookieConsentStorage.hasConsent('necessary'), true);
    assert.equal(cookieConsentStorage.hasConsent('preferences'), false);
    assert.equal(cookieConsentStorage.hasConsent('analytics'), false);
  });

  it('persists preferences with 6-month TTL and dispatches change event', () => {
    const saved = cookieConsentStorage.save({ preferences: true, analytics: false });

    assert.equal(saved.preferences.necessary, true);
    assert.equal(saved.preferences.preferences, true);
    assert.equal(saved.preferences.analytics, false);
    assert.ok(saved.expiresAt > Date.now() + 179 * 24 * 60 * 60 * 1000);
    assert.equal(cookieConsentStorage.hasConsent('preferences'), true);
    assert.equal(cookieConsentStorage.hasConsent('analytics'), false);
    assert.equal(env.dispatched.length, 1);
    assert.equal(env.dispatched[0].type, COOKIE_CONSENT_CHANGE_EVENT);
  });

  it('auto-purges expired consent records', () => {
    env.store.set(
      'lagloire_cookie_consent',
      JSON.stringify({
        version: 1,
        updatedAt: new Date(0).toISOString(),
        expiresAt: Date.now() - 1000,
        preferences: { necessary: true, preferences: true, analytics: true },
      })
    );

    assert.equal(cookieConsentStorage.get(), null);
    assert.equal(cookieConsentStorage.hasConsent('preferences'), false);
    assert.equal(env.store.has('lagloire_cookie_consent'), false);
  });
});
