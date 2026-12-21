import { createContext, useContext, useEffect, useReducer } from 'react';
import { signIn, signUp, restoreSession } from '../api/auth';
import { KEYS, saveItem, getItem, removeItem } from '../storage/storage';

const AuthContext = createContext(null);

const initialState = { user: null, token: null, isLoading: true };

function authReducer(state, action) {
  switch (action.type) {
    case 'RESTORE':
      return { user: action.user, token: action.token, isLoading: false };
    case 'LOGIN':
      return { ...state, user: action.user, token: action.token };
    case 'LOGOUT':
      return { ...state, user: null, token: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    (async () => {
      const saved = await getItem(KEYS.AUTH);
      if (!saved?.refreshToken) {
        return dispatch({ type: 'RESTORE', user: null, token: null });
      }
      try {
        const session = await restoreSession(saved.refreshToken);
        await saveItem(KEYS.AUTH, { refreshToken: session.refreshToken, user: session.user });
        dispatch({ type: 'RESTORE', user: session.user, token: session.token });
      } catch (e) {
        if (e.message === 'Pas de connexion internet.') {
          dispatch({ type: 'RESTORE', user: saved.user, token: null });
        } else {
          await removeItem(KEYS.AUTH);
          dispatch({ type: 'RESTORE', user: null, token: null });
        }
      }
    })();
  }, []);

  const startSession = async (session) => {
    await saveItem(KEYS.AUTH, { refreshToken: session.refreshToken, user: session.user });
    dispatch({ type: 'LOGIN', user: session.user, token: session.token });
  };

  const login = async (email, password) => startSession(await signIn(email, password));
  const register = async (name, email, password) => startSession(await signUp(name, email, password));

  const logout = async () => {
    await removeItem(KEYS.AUTH);
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);