import { StrictMode, type ReactNode } from 'react';
import './App.css';
import ScrollWatchContextProvider from './context/ScrollWatchContext';
import './index.css';

/** Everything around the router, the same in the browser and in prerendering. */
function App({ children }: { children: ReactNode }) {
  return (
    <StrictMode>
      <ScrollWatchContextProvider>{children}</ScrollWatchContextProvider>
    </StrictMode>
  );
}

export default App;
