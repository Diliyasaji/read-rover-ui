import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import React from 'react';
import { MockAuthProvider } from './context/MockAuthContext.tsx';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MockAuthProvider>
      <App />
    </MockAuthProvider>
  </React.StrictMode>,
);


