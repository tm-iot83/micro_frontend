import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ModeToggle } from "./mode-toggle";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logout } from "../store/authSlice";
function Header() {
    const dispatch = useAppDispatch();
    const { isLoggedIn, email } = useAppSelector(state => state.auth);
    const navigate = useNavigate();
    const handleAuthClick = () => {
        if (isLoggedIn) {
            dispatch(logout());
        }
        else {
            navigate("/login");
        }
    };
    return (_jsxs("header", { className: "flex justify-between items-center header", children: [_jsxs("div", { className: "flex items-center gap-1", children: [_jsx("img", { src: "/image.png", alt: "logo", className: "logo" }), _jsx("h2", { children: "IoT83" })] }), _jsxs("div", { className: "flex items-center", children: [isLoggedIn && email && (_jsx("span", { className: "margin-x", children: email })), _jsx(ModeToggle, {}), _jsx("button", { className: "button-primary margin-x", onClick: handleAuthClick, children: isLoggedIn ? "Logout" : "Login" })] })] }));
}
export default Header;
