import { createSlice } from '@reduxjs/toolkit';
import jwtDecode from "jwt-decode";

const token = localStorage.getItem('token');
let user = null;

if (token) {
  try {
    user = jwtDecode(token);
  } catch (error) {
    localStorage.removeItem('token');
  }
}

const initialState = {
  user,
  token,
  isAuthenticated: !!token,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action) => {
      const { token } = action.payload;
      state.token = token;
      localStorage.setItem('token', token);
      try {
        state.user = jwtDecode(token);
      } catch (error) {
        state.user = null;
      }
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
