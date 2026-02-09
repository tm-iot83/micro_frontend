import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from 'react-router-dom';
import { ThemeProvider } from './contexts/theme-context';
import Header from './components/header';
import { SidebarProvider } from './contexts/sideBar-context';
function Layout() {
    return (_jsx("div", { className: "layout-container", children: _jsx(ThemeProvider, { defaultTheme: "dark", storageKey: "vite-ui-theme", children: _jsxs(SidebarProvider, { children: [_jsx(Header, {}), _jsx("main", { className: "", children: _jsx(Outlet, {}) }), _jsx("footer", { className: "border-t text-sm text-gray-500 text-center", children: "\u00A9 2026 IoT83" })] }) }) }));
}
export default Layout;
