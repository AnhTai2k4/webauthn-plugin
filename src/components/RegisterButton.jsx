import React, { useState } from 'react';
import { useWebAuthn } from '../context/WebAuthnContext';

const RegisterButton = ({ username, onSuccess, onError, className, children }) => {
  const [loading, setLoading] = useState(false);
  const client = useWebAuthn();

  const handleRegister = async () => {
    if (!username) {
        if (onError) onError(new Error("Username is required"));
        else alert("Username is required");
        return;
    }
    setLoading(true);
    try {
      const result = await client.register(username);
      if (onSuccess) onSuccess(result);
    } catch (err) {
      if (onError) {
        onError(err);
      } else {
        alert('Registration failed: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleRegister} disabled={loading} className={className}>
      {children || (loading ? 'Registering...' : 'Register WebAuthn')}
    </button>
  );
};

export { RegisterButton };
