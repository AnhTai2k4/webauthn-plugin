import { startRegistration, startAuthentication } from '@simplewebauthn/browser';
import axios from 'axios';

class WebAuthnClient {
  constructor(apiBaseUrl = 'http://localhost:3001/api') {
    this.apiBaseUrl = apiBaseUrl;
  }

  async register(username, deviceName = 'Default Device') {
    try {
      // Lấy options từ server
      const res = await axios.post(`${this.apiBaseUrl}/user/register/option`, { username });
      const options = res.data.option || res.data;

      // Gọi WebAuthn API
      const attResp = await startRegistration(options);

      // Verify với server
      const verifyRes = await axios.post(`${this.apiBaseUrl}/user/register/verify`, {
        username,
        attResp,
        deviceName
      });

      return verifyRes.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message);
    }
  }

  async login(username) {
    try {
      // Lấy options từ server
      const res = await axios.post(`${this.apiBaseUrl}/user/login/option`, { username });
      const options = res.data;

      // Gọi WebAuthn API
      const authResp = await startAuthentication(options);

      // Verify với server
      const verifyRes = await axios.post(`${this.apiBaseUrl}/user/login/verify`, {
        username,
        authResp
      });

      return verifyRes.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message);
    }
  }

  async getCredentials(userId, token) {
    // Gọi API lấy danh sách
    const res = await axios.get(`${this.apiBaseUrl}/user/credentials/${userId}`, {
      headers: { token: `Bearer ${token}` } // Header token để xác thực
    });
    return res.data;
  }

  async addRegister(username, deviceName) {
    try {
      // Lấy options từ server (API: /user/register/add)
      const res = await axios.post(`${this.apiBaseUrl}/user/register/add`, { username });
      // Xử lý dữ liệu trả về từ BE: đôi khi option nằm trong res.data.option
      const options = res.data.option || res.data;

      // Gọi WebAuthn API
      const attResp = await startRegistration(options);

      // Verify với server (API: /user/register/addVerify)
      const verifyRes = await axios.post(`${this.apiBaseUrl}/user/register/addVerify`, {
        username,
        attResp,
        deviceName
      });

      return verifyRes.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message);
    }
  }

  async renameCredential(userId, credentialId, name, token) {
      // Encode ID vì nó có thể chứa ký tự đặc biệt
      const encodedId = encodeURIComponent(credentialId);
      // Theo yêu cầu của user, dùng method PATCH
      const res = await axios.patch(`${this.apiBaseUrl}/user/credentials/${userId}/${encodedId}`, 
        { name },
        { headers: { token: `Bearer ${token}` } }
      );
      return res.data;
  }

  async deleteCredential(userId, credentialId, token) {
    const encodedId = encodeURIComponent(credentialId);
    const res = await axios.delete(`${this.apiBaseUrl}/user/credentials/${userId}/${encodedId}`, {
      headers: { token: `Bearer ${token}` }
    });
    return res.data;
  }
}

export { WebAuthnClient };