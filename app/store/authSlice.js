import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: null,
  isLoggedIn: false,
  isGuest: false,
  hasCompletedWelcome: false,
  profileImage: null // Add profileImage to state
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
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
    setProfileImage: (state, action) => { // New reducer for profile image
      state.profileImage = action.payload;
    },
    logout: (state) => {
      return initialState;
    },
  },
});

export const { setUser, setToken, setAuthState, setGuest, setProfileImage, logout } = authSlice.actions;
export default authSlice.reducer;