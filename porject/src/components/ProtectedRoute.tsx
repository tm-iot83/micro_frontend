import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import type { ReactNode } from "react";

type ProtectedRouteProps = {
    children: ReactNode;
};

function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { isLoggedIn } = useAppSelector(state => state.auth);
    
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }
    
    return <>{children}</>;
}

export default ProtectedRoute;
