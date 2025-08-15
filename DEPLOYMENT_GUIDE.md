# 🚀 Hướng dẫn Deployment hoàn chỉnh

## ✅ Đã hoàn thành

### 1. Cấu hình EAS
- ✅ `eas build:configure` - Cấu hình build
- ✅ `eas update:configure` - Cấu hình OTA updates
- ✅ Tạo channels: `production`, `preview`, `development`

### 2. Biến môi trường & Secrets
- ✅ File `.env` cho development
- ✅ Cấu hình trong `eas.json` cho 3 profiles
- ✅ EAS Secret đã tạo: `API_KEY`

### 3. Credentials
- ✅ iOS credentials được EAS tự tạo
- ✅ Android keystore cần tạo thủ công (hướng dẫn có sẵn)

### 4. CI/CD với GitHub Actions
- ✅ Workflow Preview (develop branch)
- ✅ Workflow Release (main branch + tags)
- ✅ Scripts hướng dẫn thiết lập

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
# Sau khi tạo keystore
eas build --profile development --platform android --non-interactive
eas build --profile development --platform ios --non-interactive
```

#### 2. Build preview (nội bộ)
```bash
eas build --profile preview --platform all --non-interactive
```

#### 3. Build production (cho store)
```bash
eas build --profile production --platform all --non-interactive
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

## 🔑 Thiết lập Keystore (Android)

### Cách 1: Online Generator
1. Truy cập: https://keystore.online/
2. Điền thông tin:
   - Keystore password: `my-keystore-password`
   - Key alias: `my-key-alias`
   - Key password: `my-key-password`
   - Validity: `10000`
   - Algorithm: `RSA`
   - Key size: `2048`
3. Tải file keystore về
4. Đặt tên: `my-release-key.keystore`

### Cách 2: Java keytool
```bash
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

### Upload keystore lên EAS
```bash
eas credentials --platform android --profile production
```

## 📱 CI/CD với GitHub Actions

### Thiết lập
1. Tạo Expo Access Token: https://expo.dev/accounts/[username]/settings/access-tokens
2. Thêm secret `EXPO_TOKEN` vào GitHub: https://github.com/[username]/[repo]/settings/secrets/actions

### Workflows
- **Preview**: Tự động chạy khi push lên `develop` branch
- **Release**: Tự động chạy khi push tag `v*` hoặc push lên `main` branch

### Test CI/CD
```bash
# Test preview
git push origin develop

# Test release
git tag v1.0.0
git push origin v1.0.0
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

1. **Tạo keystore cho Android** (nếu chưa làm)
2. **Thiết lập GitHub Secrets** cho CI/CD
3. **Cấu hình app store credentials** cho submit
4. **Test build và deploy**

## 📋 Checklist

- [x] Cấu hình EAS Build
- [x] Cấu hình EAS Update
- [x] Tạo channels
- [x] Thiết lập biến môi trường
- [x] Tạo EAS Secrets
- [x] Tạo GitHub Actions workflows
- [ ] Tạo Android keystore
- [ ] Upload keystore lên EAS
- [ ] Thiết lập GitHub Secrets
- [ ] Test CI/CD
- [ ] Cấu hình app store credentials

## 🔗 Scripts hữu ích

```bash
# Hướng dẫn secrets
npm run setup-secrets

# Hướng dẫn credentials
npm run setup-credentials

# Hướng dẫn keystore
npm run setup-keystore

# Hướng dẫn GitHub Secrets
npm run setup-github-secrets
```

## 🚨 Troubleshooting

### Lỗi keystore
- Sử dụng online generator: https://keystore.online/
- Hoặc cài Java Development Kit

### Lỗi build
- Kiểm tra credentials: `eas credentials --platform android`
- Kiểm tra secrets: `eas env:list`

### Lỗi CI/CD
- Kiểm tra EXPO_TOKEN trong GitHub Secrets
- Kiểm tra workflow logs trong Actions tab
