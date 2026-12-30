const USER_KEY = 'lagloire_auth_user';
export const AUTH_CHANGE_EVENT = 'lagloire:auth-change';

function notifyAuthChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT));
  }
}

/**
 * Stocke uniquement le profil public non sensible en sessionStorage pour un rendu immédiat.
 * Le jeton JWT est exclusivement conservé dans un cookie HttpOnly géré par le navigateur.
 */
export const authStorage = {
  getUser() {
    try {
      const raw = window.sessionStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  setUser(user) {
    try {
      if (user) {
        window.sessionStorage.setItem(USER_KEY, JSON.stringify(user));
      } else {
        window.sessionStorage.removeItem(USER_KEY);
      }
      notifyAuthChange();
    } catch {
      // Ignore storage errors
    }
  },

  clearSession() {
    try {
      window.sessionStorage.removeItem(USER_KEY);
      notifyAuthChange();
    } catch {
      // Ignore
    }
  },
};
