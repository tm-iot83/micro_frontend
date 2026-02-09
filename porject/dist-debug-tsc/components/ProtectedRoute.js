import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
function ProtectedRoute({ children }) {
    const { isLoggedIn } = useAppSelector(state => state.auth);
    if (!isLoggedIn) {
        return _jsx(Navigate, { to: "/login", replace: true });
    }
    return _jsx(_Fragment, { children: children });
}
export default ProtectedRoute;
