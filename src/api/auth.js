import { request } from './client';
import { FIREBASE_API_KEY } from '../config';

const AUTH_URL = 'https://identitytoolkit.googleapis.com/v1/accounts';
const TOKEN_URL = `https://securetoken.googleapis.com/v1/token?key=${FIREBASE_API_KEY}`;

const ERRORS = {
  EMAIL_EXISTS: 'Cet email est déjà utilisé.',
  INVALID_EMAIL: 'Adresse email invalide.',
  INVALID_LOGIN_CREDENTIALS: 'Email ou mot de passe incorrect.',
  EMAIL_NOT_FOUND: 'Email ou mot de passe incorrect.',
  INVALID_PASSWORD: 'Email ou mot de passe incorrect.',
  WEAK_PASSWORD: 'Le mot de passe doit contenir au moins 6 caractères.',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Trop de tentatives. Réessaie plus tard.',
};

async function firebase(endpoint, body) {
  try {
    return await request(`${AUTH_URL}:${endpoint}?key=${FIREBASE_API_KEY}`, { method: 'POST', body });
  } catch (e) {
    const code = e.message.split(' ')[0];
    throw new Error(ERRORS[code] || e.message);
  }
}

const avatarUrl = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=FF8A00&color=fff&bold=true`;

function toUser(data) {
  const name = data.displayName || data.email.split('@')[0];
  return { id: data.localId, email: data.email, firstName: name, lastName: '', image: avatarUrl(name) };
}

export async function signUp(name, email, password) {
  const created = await firebase('signUp', { email, password, returnSecureToken: true });
  const updated = await firebase('update', {
    idToken: created.idToken,
    displayName: name,
    returnSecureToken: true,
  });
  return {
    user: toUser({ ...updated, localId: created.localId }),
    token: updated.idToken || created.idToken,
    refreshToken: updated.refreshToken || created.refreshToken,
  };
}

export async function signIn(email, password) {
  const data = await firebase('signInWithPassword', { email, password, returnSecureToken: true });
  return { user: toUser(data), token: data.idToken, refreshToken: data.refreshToken };
}

export async function restoreSession(refreshToken) {
  const t = await request(TOKEN_URL, {
    method: 'POST',
    body: { grant_type: 'refresh_token', refresh_token: refreshToken },
  });
  const info = await firebase('lookup', { idToken: t.id_token });
  return { user: toUser(info.users[0]), token: t.id_token, refreshToken: t.refresh_token };
}