import React, { useState } from 'react';
import { RegisterButton, LoginButton, CredentialManager, WebAuthnProvider } from 'webauthn-react-plugin';

const AppContent = () => {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null); // Lưu thông tin user sau khi đăng nhập
  const [message, setMessage] = useState('');
  const [showDevices, setShowDevices] = useState(false); // Toggle danh sách thiết bị

  const handleSuccess = (result) => {
    console.log("Success result:", result);
    if (result.Access_token) {
        // Đăng nhập thành công (có token)
        setMessage('Đăng nhập thành công!');
        // Cập nhật userId lấy từ server trả về
        setUser({ username, token: result.Access_token, id: result.userId }); 
        // Tự động hiện danh sách thiết bị
        setShowDevices(true);
    } else {
        setMessage('Success: ' + JSON.stringify(result));
    }
  };
  
  const handleError = (error) => {
      setMessage('Error: ' + error.message);
  }

  const handleLogout = () => {
      setUser(null);
      setShowDevices(false);
      setMessage('');
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{textAlign: 'center', color: '#333'}}>WebAuthn Demo Plugin</h1>
      
      {!user ? (
          <div style={{backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px'}}>
            <h3 style={{marginTop: 0}}>Đăng nhập / Đăng ký</h3>
            <div style={{ marginBottom: '20px' }}>
                <input
                type="text"
                placeholder="Nhập Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ padding: '10px', marginRight: '10px', width: '60%', border: '1px solid #ccc', borderRadius: '4px' }}
                />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
                <RegisterButton username={username} onSuccess={handleSuccess} onError={handleError} className="btn-register" />
                <LoginButton username={username} onSuccess={handleSuccess} onError={handleError} className="btn-login" />
            </div>
            <p style={{fontSize: '0.9em', color: '#666', marginTop: '10px'}}>
                * Nhập username chưa tồn tại để Đăng ký.<br/>
                * Nhập username đã có để Đăng nhập.
            </p>
          </div>
      ) : (
          <div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '8px'}}>
                <div>
                    <h2 style={{margin: 0, color: '#1565c0'}}>Xin chào, {user.username}</h2>
                    <p style={{margin: '5px 0 0 0', fontSize: '0.8em', color: '#555'}}>ID: {user.id}</p>
                </div>
                <button onClick={handleLogout} style={{padding: '8px 15px', backgroundColor: '#fff', border: '1px solid #1565c0', color: '#1565c0', borderRadius: '4px', cursor: 'pointer'}}>Đăng xuất</button>
              </div>
              
              <div style={{marginTop: '20px'}}>
                  <button 
                    onClick={() => setShowDevices(!showDevices)}
                    style={{
                        width: '100%',
                        padding: '10px',
                        backgroundColor: '#f0f0f0',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        display: 'flex',
                        justifyContent: 'space-between'
                    }}
                  >
                      <span>🔐 Quản lý thiết bị WebAuthn</span>
                      <span>{showDevices ? '▼' : '▶'}</span>
                  </button>
                  
                  {showDevices && (
                      <div style={{border: '1px solid #f0f0f0', borderTop: 'none', padding: '15px'}}>
                          {/* Truyền thêm username cho CredentialManager để dùng tính năng thêm thiết bị */}
                          <CredentialManager userId={user.id} token={user.token} username={user.username} onError={handleError} />
                      </div>
                  )}
              </div>
          </div>
      )}

      {message && (
          <div style={{ 
              marginTop: '20px', 
              padding: '15px', 
              border: '1px solid #ccc', 
              borderRadius: '4px',
              backgroundColor: message.startsWith('Error') ? '#ffebee' : '#e8f5e9',
              color: message.startsWith('Error') ? '#c62828' : '#2e7d32'
          }}>
              {message}
          </div>
      )}
      
      <style>{`
        .btn-register { background-color: #4caf50; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; }
        .btn-login { background-color: #2196f3; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; }
        button:disabled { opacity: 0.7; cursor: not-allowed; }
      `}</style>
    </div>
  );
};

const App = () => {
    return (
        <WebAuthnProvider apiBaseUrl="http://localhost:3001/api">
            <AppContent />
        </WebAuthnProvider>
    );
};

export default App;
