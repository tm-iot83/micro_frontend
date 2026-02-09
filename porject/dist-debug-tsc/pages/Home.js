import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Sidebar from "../components/sidebar";
import { useSidebar } from "../contexts/sideBar-context";
function Home() {
    const { toggleSidebar } = useSidebar();
    return (_jsxs("div", { className: "flex", children: [_jsx(Sidebar, {}), _jsx("button", { className: "flex button side-button", onClick: toggleSidebar, children: _jsx("i", { className: "fa-solid fa-sidebar" }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-semibold ", children: "Welcome to IoT83 Dashboard" }), _jsx("p", { className: "text-gray-700", children: "This is your central hub for monitoring and managing your IoT devices. Use the navigation to explore different sections." }), _jsxs("div", { className: "mt-8 grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { className: "p-6 bg-white rounded-lg shadow-sm border border-gray-200", children: [_jsx("h3", { className: "text-lg font-medium", children: "Device Status" }), _jsx("p", { className: "text-sm text-gray-600", children: "All systems are currently operational." })] }), _jsxs("div", { className: "p-6 bg-white rounded-lg shadow-sm border border-gray-200", children: [_jsx("h3", { className: "text-lg font-medium", children: "Recent Alerts" }), _jsx("p", { className: "text-sm text-gray-600", children: "No new alerts in the last 24 hours." })] })] })] })] }));
}
export default Home;
