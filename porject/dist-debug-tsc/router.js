import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout";
import Home from "./pages/Home";
import Login from "./pages/login";
import ProtectedRoute from "./components/ProtectedRoute";
import { lazy } from "react";
const Upload = lazy(() => import("app3/upload"));
function RouteSetup() {
    return (_jsx(BrowserRouter, { children: _jsx(Routes, { children: _jsxs(Route, { path: "/", element: _jsx(Layout, {}), children: [_jsx(Route, { index: true, element: _jsx(ProtectedRoute, { children: _jsx(Home, {}) }) }), _jsx(Route, { path: "/upload", element: _jsx(ProtectedRoute, { children: _jsx(Upload, {}) }) }), _jsx(Route, { path: "/login", element: _jsx(Login, {}) })] }) }) }));
}
export default RouteSetup;
