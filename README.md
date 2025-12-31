# WebAuthn React Plugin

Một plugin React giúp tích hợp tính năng xác thực không mật khẩu (Passwordless Authentication) sử dụng WebAuthn (FIDO2) vào ứng dụng của bạn một cách dễ dàng. Plugin này hỗ trợ Đăng ký, Đăng nhập, và Quản lý thiết bị xác thực (Thêm, Sửa, Xóa).

## Tính năng chính

*   🔐 **Đăng ký & Đăng nhập:** Hỗ trợ quy trình WebAuthn đầy đủ (Register/Login).
*   📱 **Quản lý thiết bị:** Component có sẵn để xem danh sách, thêm thiết bị mới, đổi tên và xóa thiết bị.
*   🔌 **Backend Agnostic:** Hoạt động với bất kỳ Backend nào (Node.js, Java, Python...) miễn là tuân thủ chuẩn API.
*   🎨 **Dễ dàng tùy biến:** Cung cấp các Component React sẵn dùng và Context API linh hoạt.

## Cài đặt

Bạn có thể cài đặt plugin thông qua npm (sau khi publish) hoặc cài từ mã nguồn local:

```bash
npm install webauthn-react-plugin
```

## Yêu cầu Backend (API Contract)

Để plugin hoạt động, Backend của bạn cần cung cấp các API endpoints sau (Base URL do bạn cấu hình):

| Method | Endpoint | Mô tả | Body Request | Body Response (Success) |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/user/register/option` | Lấy challenge đăng ký | `{ username: string }` | `{ option: PublicKeyCredentialCreationOptions }` |
| **POST** | `/user/register/verify` | Xác thực đăng ký | `{ username, attResp, deviceName }` | `{ verified: true }` |
| **POST** | `/user/login/option` | Lấy challenge đăng nhập | `{ username: string }` | `PublicKeyCredentialRequestOptions` |
| **POST** | `/user/login/verify` | Xác thực đăng nhập | `{ username, authResp }` | `{ Access_token: string, userId: string }` |
| **POST** | `/user/register/add` | Lấy option thêm thiết bị | `{ username: string }` | `{ option: PublicKeyCredentialCreationOptions }` |
| **POST** | `/user/register/addVerify`| Xác thực thêm thiết bị | `{ username, attResp, deviceName }` | `{ verified: true }` |
| **GET** | `/user/credentials/:userId`| Lấy danh sách thiết bị | Headers: `{ token: Bearer ... }` | `[ { credentialId, name, createdAt }, ... ]` |
| **DELETE**| `/user/credentials/:userId/:credentialId` | Xóa thiết bị | Headers: `{ token: Bearer ... }` | `{ success: true }` |
| **PATCH** | `/user/credentials/:userId/:credentialId` | Đổi tên thiết bị | Body: `{ name }`, Headers: `{ token }` | `{ success: true }` |

## Hướng dẫn sử dụng

### 1. Cấu hình Provider

Bao bọc ứng dụng của bạn (thường là trong `App.js` hoặc `index.js`) bằng `WebAuthnProvider`.

```jsx
import { WebAuthnProvider } from 'webauthn-react-plugin';

function App() {
  return (
    // Thay đổi apiBaseUrl thành địa chỉ Backend của bạn
    <WebAuthnProvider apiBaseUrl="http://localhost:3001/api">
       <YourAppContent />
    </WebAuthnProvider>
  );
}
```

### 2. Sử dụng Component Đăng ký & Đăng nhập

```jsx
import { RegisterButton, LoginButton } from 'webauthn-react-plugin';

const AuthScreen = () => {
  const handleSuccess = (result) => {
    console.log("Thành công:", result);
    // Lưu token, chuyển hướng trang...
  };

  const handleError = (error) => {
    alert("Lỗi: " + error.message);
  };

  return (
    <div>
      <input id="username" type="text" placeholder="Username" />
      
      {/* Nút Đăng ký */}
      <RegisterButton 
        username="user_input_value" 
        onSuccess={handleSuccess} 
        onError={handleError} 
      />

      {/* Nút Đăng nhập */}
      <LoginButton 
        username="user_input_value" 
        onSuccess={handleSuccess} 
        onError={handleError} 
      />
    </div>
  );
};
```

### 3. Quản lý danh sách thiết bị

Component `CredentialManager` giúp hiển thị danh sách, xóa và sửa tên thiết bị.

```jsx
import { CredentialManager } from 'webauthn-react-plugin';

const UserProfile = ({ user }) => {
  return (
    <div>
      <h2>Quản lý thiết bị</h2>
      {/* Cần truyền userId và token (JWT) để gọi API bảo mật */}
      <CredentialManager 
        userId={user.id} 
        username={user.username}
        token={user.token} 
        onError={(err) => console.error(err)} 
      />
    </div>
  );
};
```

## Demo

Trong thư mục `examples/demo-app` có sẵn một ứng dụng React mẫu. Để chạy thử:

1.  Start Backend (tham khảo thư mục `BE`).
2.  Chạy lệnh sau:

```bash
cd examples/demo-app
npm install
npm start
```

## Đóng góp

Mọi đóng góp đều được hoan nghênh. Vui lòng tạo Pull Request hoặc Issue trên GitHub.

## License

MIT

