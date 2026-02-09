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

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(loginStart());
        
        // Simulate API call
        setTimeout(() => {
            dispatch(loginSuccess(email));
            navigate("/");
        }, 3000);
    };
    
    return (
        <div className="center" style={{ minHeight: '90vh' }}>
            <div className="p-8 bg-white rounded-lg shadow-sm border">
                <h2 className="text-2xl font-semibold mb-4">Welcome to IoT83</h2>
                <p className="text-gray-600 mb-4">Please log in to access the dashboard.</p>
                <form className="flex flex-col gap-4 w-full" onSubmit={handleLogin}>
                    <input 
                        className="input" 
                        type="email" 
                        placeholder="Email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input 
                        className="input" 
                        type="password" 
                        placeholder="Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button 
                        className="button-primary w-full" 
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
