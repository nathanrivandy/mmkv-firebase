import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

const USER_SESSION_KEY = 'user_session';

export interface UserSession {
  uid: string;
  email: string;
  displayName?: string;
}

export const saveUserSession = (session: UserSession): void => {
  try {
    storage.set(USER_SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    console.error('Error saving user session:', error);
  }
};

export const getUserSession = (): UserSession | null => {
  try {
    const sessionString = storage.getString(USER_SESSION_KEY);
    if (sessionString) {
      return JSON.parse(sessionString) as UserSession;
    }
    return null;
  } catch (error) {
    console.error('Error getting user session:', error);
    return null;
  }
};

export const clearUserSession = (): void => {
  try {
    storage.remove(USER_SESSION_KEY);
  } catch (error) {
    console.error('Error clearing user session:', error);
  }
};

export const hasUserSession = (): boolean => {
  return storage.contains(USER_SESSION_KEY);
};
