import React, { useState, useEffect } from 'react';
import { useWebAuthn } from '../context/WebAuthnContext';

const CredentialManager = ({ userId, token, username, onError }) => {
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(false);
  const client = useWebAuthn();

  const fetchCredentials = async () => {
    // Nếu không có userId hoặc token thì không gọi API
    if (!userId || !token) {
        console.log("CredentialManager: Missing userId or token", { userId, token });
        return;
    }

    setLoading(true);
    try {
      const result = await client.getCredentials(userId, token);
      setCredentials(result.data || []);
    } catch (err) {
      console.error("Fetch credential error:", err);
      if (onError) onError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (credentialId) => {
    if (!window.confirm('Bạn có chắc muốn xóa thiết bị này?')) return;
    try {
      await client.deleteCredential(userId, credentialId, token);
      fetchCredentials(); // Reload list
    } catch (err) {
        if (onError) onError(err);
        else alert('Xóa thất bại: ' + err.message);
    }
  };
  
  const handleRename = async (credentialId, oldName) => {
      const newName = prompt("Nhập tên mới:", oldName);
      if(newName && newName !== oldName) {
          try {
             await client.renameCredential(userId, credentialId, newName, token);
             fetchCredentials();
          } catch(err) {
              if (onError) onError(err);
              else alert('Đổi tên thất bại: ' + err.message);
          }
      }
  }

  const handleAddDevice = async () => {
    const deviceName = prompt("Nhập tên cho thiết bị mới:", "Thiết bị mới");
    if (!deviceName) return;

    try {
      // Sử dụng hàm addRegister mới trong client
      await client.addRegister(username, deviceName);
      alert("Thêm thiết bị thành công!");
      fetchCredentials(); // Reload list
    } catch (err) {
      if (onError) onError(err);
      else alert('Thêm thiết bị thất bại: ' + err.message);
    }
  };

  // Gọi fetch khi component mount hoặc props thay đổi
  useEffect(() => {
    fetchCredentials();
  }, [userId, token]);

  if (loading) return <div>Đang tải danh sách thiết bị...</div>;

  return (
    <div className="webauthn-credential-list" style={{marginTop: '20px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px'}}>
        <h3>Danh sách thiết bị xác thực</h3>
        <div>
            <button onClick={handleAddDevice} style={{marginRight: '10px', fontSize: '0.9em', backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer'}}>+ Thêm thiết bị</button>
            <button onClick={fetchCredentials} style={{fontSize: '0.9em'}}>Làm mới</button>
        </div>
      </div>
      
      {credentials.length === 0 ? (
        <p style={{color: '#666', fontStyle: 'italic'}}>Chưa có thiết bị nào được đăng ký.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {credentials.map((cred) => (
            <li key={cred.credentialId} style={{ 
                border: '1px solid #ddd', 
                padding: '10px', 
                marginBottom: '10px',
                borderRadius: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#fff'
            }}>
              <div>
                <div style={{fontWeight: 'bold'}}>{cred.name || 'Thiết bị không tên'}</div>
                <div style={{ fontSize: '0.8em', color: '#666' }}>
                  ID: {cred.credentialId.substring(0, 10)}...
                </div>
                <div style={{ fontSize: '0.8em', color: '#666' }}>
                  Đăng ký: {cred.createdAt ? new Date(cred.createdAt).toLocaleDateString() : 'N/A'}
                </div>
              </div>
              <div style={{display: 'flex', gap: '5px'}}>
                <button 
                  onClick={() => handleRename(cred.credentialId, cred.name)}
                  style={{ backgroundColor: '#2196f3', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Sửa tên
                </button>
                <button 
                  onClick={() => handleDelete(cred.credentialId)}
                  style={{ backgroundColor: '#ff4444', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Xóa
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export { CredentialManager };
