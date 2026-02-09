import { ModeToggle } from "./mode-toggle"
import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { logout } from "../store/authSlice"


function Header() {
    const dispatch = useAppDispatch();
    const { isLoggedIn, email } = useAppSelector(state => state.auth);
    const navigate = useNavigate();
    
    const handleAuthClick = () => {
        if (isLoggedIn) {
            dispatch(logout());
        } else {
            navigate("/login");
        }
    };
    
    return (
        <header className="flex justify-between items-center header">
            <div className="flex items-center gap-1">
                <img src="/image.png" alt="logo" className="logo" />
                <h2>IoT83</h2>
            </div>
            <div className="flex items-center">
                {isLoggedIn && email && (
                    <span className="margin-x">{email}</span>
                )}
                <ModeToggle />
                <button 
                    className="button-primary margin-x" 
                    onClick={handleAuthClick}
                >
                    {isLoggedIn ? "Logout" : "Login"}
                </button>
            </div>
        </header>
    )
}

export default Header