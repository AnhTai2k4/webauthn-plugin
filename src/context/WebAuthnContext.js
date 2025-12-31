import React, { createContext, useContext } from 'react';
import { WebAuthnClient } from '../WebAuthnClient';

const WebAuthnContext = createContext(null);

export const WebAuthnProvider = ({ children, apiBaseUrl = 'http://localhost:3001/api' }) => {
  const client = new WebAuthnClient(apiBaseUrl);

  return (
    <WebAuthnContext.Provider value={client}>
      {children}
    </WebAuthnContext.Provider>
  );
};

export const useWebAuthn = () => {
  const context = useContext(WebAuthnContext);
  if (!context) {
    throw new Error('useWebAuthn must be used within a WebAuthnProvider');
  }
  return context;
};

