# 🚀 Hướng dẫn thiết lập môi trường

## ✅ Đã hoàn thành

### 1. Cấu hình EAS
- ✅ `eas build:configure` - Cấu hình build
- ✅ `eas update:configure` - Cấu hình OTA updates
- ✅ Tạo channels: `production`, `preview`, `development`

### 2. Biến môi trường
- ✅ File `.env` cho development
- ✅ Cấu hình trong `eas.json` cho 3 profiles
- ✅ EAS Secret đã tạo: `API_KEY`

### 3. Code structure
- ✅ Hook `useEnvironment` để truy cập biến môi trường
- ✅ Component `EnvironmentInfo` để hiển thị thông tin
- ✅ Script `setup-secrets` để hướng dẫn

## 🔧 Cách sử dụng

### Development
```bash
# Chạy app
npm start

# Hoặc
expo start
```

### Build & Deploy

#### 1. Build development (APK cho Android, Simulator cho iOS)
```bash
eas build --profile development --platform android
eas build --profile development --platform ios
```

#### 2. Build preview (nội bộ)
```bash
eas build --profile preview --platform all
```

#### 3. Build production (cho store)
```bash
eas build --profile production --platform all
```

#### 4. Publish OTA updates
```bash
# Cho production
eas update --channel production --message "Update description"

# Cho preview
eas update --channel preview --message "Update description"
```

## 🔐 Quản lý Secrets

### Xem danh sách secrets
```bash
eas env:list
```

### Tạo secret mới
```bash
eas env:create --scope project --name SECRET_NAME --value "secret_value"
```

### Xóa secret
```bash
eas env:delete --scope project --name SECRET_NAME
```

## 📱 Sử dụng trong code

```typescript
import { useEnvironment } from '../hooks/useEnvironment';

const MyComponent = () => {
  const { apiBaseUrl, apiKey, environment } = useEnvironment();
  
  // Sử dụng các biến môi trường
  console.log('Environment:', environment);
  console.log('API URL:', apiBaseUrl);
};
```

## 🎯 Next Steps

1. **Thay thế placeholder values** trong `eas.json` với giá trị thật
2. **Tạo thêm secrets** cho production (database, API keys, etc.)
3. **Setup CI/CD** với GitHub Actions
4. **Configure app store credentials** cho submit

## 📋 Checklist

- [ ] Thay `dev_api_key_placeholder` bằng API key thật
- [ ] Thay `staging_api_key_placeholder` bằng API key thật  
- [ ] Thay `production_api_key_placeholder` bằng API key thật
- [ ] Cấu hình iOS credentials (Apple Developer Account)
- [ ] Cấu hình Android credentials (Google Play Console)
- [ ] Setup GitHub Actions cho CI/CD
