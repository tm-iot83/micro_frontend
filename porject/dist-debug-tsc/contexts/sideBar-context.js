import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, } from "react";
const SidebarContext = createContext(undefined);
export function SidebarProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    const toggleSidebar = () => {
        setIsOpen((prev) => !prev);
        console.log(isOpen);
    };
    return (_jsx(SidebarContext.Provider, { value: { isOpen, toggleSidebar }, children: children }));
}
export function useSidebar() {
    const context = useContext(SidebarContext);
    if (!context) {
        throw new Error("useSidebar must be used within a SidebarProvider");
    }
    return context;
}
