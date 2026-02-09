import { createSlice } from '@reduxjs/toolkit';
// Check localStorage for initial state
const storedEmail = typeof window !== 'undefined' ? localStorage.getItem('email') : null;
const initialState = {
    isLoggedIn: !!storedEmail,
    email: storedEmail,
    loading: false,
};
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginStart: (state) => {
            state.loading = true;
        },
        loginSuccess: (state, action) => {
            state.isLoggedIn = true;
            state.email = action.payload;
            state.loading = false;
            localStorage.setItem('email', action.payload);
        },
        loginFailure: (state) => {
            state.loading = false;
        },
        logout: (state) => {
            state.isLoggedIn = false;
            state.email = null;
            state.loading = false;
            localStorage.removeItem('email');
        },
    },
});
export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;
