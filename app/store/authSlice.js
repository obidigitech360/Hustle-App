import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: null,
  isLoggedIn: false,
  isGuest: false,
  hasCompletedWelcome: false
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    logout: (state) => {
      return initialState; // Reset to initial state
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setAuthState: (state, action) => {
      return { ...state, ...action.payload };
    },
    setGuest: (state) => {
      state.isGuest = true;
      state.isLoggedIn = true;
    },
    logout: (state) => {
      return initialState;
    },
  },
});

export const { setUser, setToken, setAuthState, setGuest, logout } = authSlice.actions;
export default authSlice.reducer;