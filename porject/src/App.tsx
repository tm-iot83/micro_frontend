import { Provider } from 'react-redux';
import { store } from './store';
import RouteSetup from './router';

function App() {
  return (
    <Provider store={store}>
      <RouteSetup />
    </Provider>
  );
}

export default App;
