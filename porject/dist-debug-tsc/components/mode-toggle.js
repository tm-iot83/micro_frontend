import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from "react";
import { useTheme } from "../contexts/theme-context";
export function ModeToggle() {
    const { setTheme } = useTheme();
    const [dark, setDark] = useState(false);
    return (_jsx("div", { children: dark ? _jsx("button", { className: "button-primary", onClick: () => { setTheme("light"); setDark(false); }, children: _jsx("i", { className: "fa fa-moon-o", "aria-hidden": "true" }) }) : _jsx("button", { className: "button-primary", onClick: () => { setTheme("dark"); setDark(true); }, children: _jsx("i", { className: "fa fa-sun-o", "aria-hidden": "true" }) }) }));
}
