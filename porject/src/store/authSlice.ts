import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
    isLoggedIn: boolean;
    email: string | null;
    loading: boolean;
}

// Check localStorage for initial state
const storedEmail = typeof window !== 'undefined' ? localStorage.getItem('email') : null;

const initialState: AuthState = {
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
        loginSuccess: (state, action: PayloadAction<string>) => {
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
