import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loginStart, loginSuccess } from "../store/authSlice";
function Login() {
    const dispatch = useAppDispatch();
    const { isLoggedIn, loading } = useAppSelector(state => state.auth);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    // Redirect if already logged in
    if (isLoggedIn) {
        navigate("/");
        return null;
    }
    const handleLogin = (e) => {
        e.preventDefault();
        dispatch(loginStart());
        // Simulate API call
        setTimeout(() => {
            dispatch(loginSuccess(email));
            navigate("/");
        }, 3000);
    };
    return (_jsx("div", { className: "center", style: { minHeight: '90vh' }, children: _jsxs("div", { className: "p-8 bg-white rounded-lg shadow-sm border", children: [_jsx("h2", { className: "text-2xl font-semibold mb-4", children: "Welcome to IoT83" }), _jsx("p", { className: "text-gray-600 mb-4", children: "Please log in to access the dashboard." }), _jsxs("form", { className: "flex flex-col gap-4 w-full", onSubmit: handleLogin, children: [_jsx("input", { className: "input", type: "email", placeholder: "Email", value: email, onChange: (e) => setEmail(e.target.value), required: true }), _jsx("input", { className: "input", type: "password", placeholder: "Password", value: password, onChange: (e) => setPassword(e.target.value), required: true }), _jsx("button", { className: "button-primary w-full", type: "submit", disabled: loading, children: loading ? "Logging in..." : "Login" })] })] }) }));
}
export default Login;
