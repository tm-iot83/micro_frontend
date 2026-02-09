import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { useSidebar } from "../contexts/sideBar-context";
export default function Sidebar() {
    const { isOpen } = useSidebar();
    return (_jsxs("div", { children: [!isOpen &&
                _jsx("aside", { className: "sidebar min-h-screen border-r", children: _jsxs("ul", { className: "decoration-none", children: [_jsx("li", { className: "side-list", children: _jsx("i", { className: "fa-jelly-duo fa-regular fa-grid" }) }), _jsx("li", { className: "side-list", children: _jsx("i", { className: "fa-solid fa-upload" }) })] }) }), isOpen &&
                _jsx("aside", { className: "sidebar min-w-225 min-h-screen border-r", children: _jsxs("ul", { className: "decoration-none", children: [_jsxs("li", { className: "side-list", children: [_jsx("i", { className: "fa-jelly-duo fa-regular fa-grid" }), _jsx(Link, { className: "side-link", to: "/", children: "Dashboard" })] }), _jsxs("li", { className: "side-list", children: [_jsx("i", { className: "fa-solid fa-upload" }), _jsx(Link, { className: "side-link", to: "/upload", children: "Upload Data" })] })] }) })] }));
}
