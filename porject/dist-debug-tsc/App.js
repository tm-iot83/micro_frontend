import { jsx as _jsx } from "react/jsx-runtime";
import { Provider } from 'react-redux';
import { store } from './store';
import RouteSetup from './router';
function App() {
    return (_jsx(Provider, { store: store, children: _jsx(RouteSetup, {}) }));
}
export default App;
