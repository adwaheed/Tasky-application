import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store';

interface AuthState {
  user: {
    _id?: string;
    email?: string;
    name?: string;
    image?: string;
    role?: 'USER' | 'ADMIN';
  } | null;
  token: string | null;
  tempEmail: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  tempEmail: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: AuthState['user']; token: string }>
    ) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      // Set token in cookies with HttpOnly and Secure flags
      if (typeof window !== 'undefined') {
        document.cookie = `token=${token}; path=/; max-age=2592000; SameSite=Strict${
          window.location.protocol === 'https:' ? '; Secure' : ''
        }`;
      }
    },
    setTempEmail: (state, action: PayloadAction<string>) => {
      state.tempEmail = action.payload;
    },
    clearTempEmail: (state) => {
      state.tempEmail = null;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      // Remove token from cookies
      if (typeof window !== 'undefined') {
        document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }
    },
  },
});

export const { setCredentials, setTempEmail, clearTempEmail, logout } = authSlice.actions;

export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectCurrentToken = (state: RootState) => state.auth.token;
export const selectTempEmail = (state: RootState) => state.auth.tempEmail;

export default authSlice.reducer;