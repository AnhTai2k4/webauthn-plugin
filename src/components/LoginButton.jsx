import React, { useState } from 'react';
import { useWebAuthn } from '../context/WebAuthnContext';

const LoginButton = ({ username, onSuccess, onError, className, children }) => {
  const [loading, setLoading] = useState(false);
  const client = useWebAuthn();

  const handleLogin = async () => {
      if (!username) {
        if (onError) onError(new Error("Username is required"));
        else alert("Username is required");
        return;
    }
    setLoading(true);
    try {
      const result = await client.login(username);
      if (onSuccess) onSuccess(result);
    } catch (err) {
      if (onError) {
        onError(err);
      } else {
        alert('Login failed: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleLogin} disabled={loading} className={className}>
      {children || (loading ? 'Logging in...' : 'Login with WebAuthn')}
    </button>
  );
};

export { LoginButton };
