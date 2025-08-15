# 🚀 MyApp - React Native với Expo & EAS

Dự án React Native được cấu hình hoàn chỉnh với Expo, EAS Build, EAS Update và CI/CD pipeline.

## ✨ Tính năng

- 📱 **React Native** với Expo SDK 53
- 🔧 **EAS Build** - Build native apps trên cloud
- 🔄 **EAS Update** - OTA updates không cần review store
- 🤖 **CI/CD** - GitHub Actions tự động build & deploy
- 🔐 **Environment Variables** - Quản lý secrets an toàn
- 📦 **TypeScript** - Type safety
- 🎨 **Modern UI** - Expo Router, Themed components

## 🚀 Quick Start

### Development
```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm start

# Hoặc
expo start
```

### Build & Deploy
```bash
# Build development
eas build --profile development --platform android --non-interactive

# Build production
eas build --profile production --platform all --non-interactive

# Publish OTA update
eas update --channel production --message "Update description"
```

## 📁 Cấu trúc dự án

```
myapp/
├── app/                    # Expo Router pages
├── components/             # React components
├── hooks/                  # Custom hooks
├── scripts/                # Setup scripts
├── .github/workflows/      # CI/CD workflows
├── eas.json               # EAS configuration
├── app.json               # Expo configuration
└── package.json           # Dependencies
```

## 🔧 Scripts hữu ích

```bash
# Hướng dẫn thiết lập
npm run setup-secrets      # EAS Secrets
npm run setup-credentials  # EAS Credentials  
npm run setup-keystore     # Android Keystore
npm run setup-github-secrets # GitHub Secrets

# Development
npm start                  # Expo development server
npm run android           # Android development
npm run ios               # iOS development
npm run web               # Web development
npm run lint              # ESLint
```

## 📚 Hướng dẫn chi tiết

- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Hướng dẫn deployment hoàn chỉnh
- [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) - Thiết lập môi trường

## 🔐 Environment Variables

Dự án sử dụng biến môi trường cho các môi trường khác nhau:

- **Development**: `.env` file
- **Preview/Production**: EAS Secrets

```typescript
import { useEnvironment } from '../hooks/useEnvironment';

const { apiBaseUrl, apiKey, environment } = useEnvironment();
```

## 🏗️ Build Profiles

- **development**: APK cho Android, Simulator cho iOS
- **preview**: Internal testing
- **production**: App store release

## 🔄 CI/CD Pipeline

### Preview Workflow
- Trigger: Push to `develop` branch
- Actions: Build preview + OTA update

### Release Workflow  
- Trigger: Push tag `v*` or `main` branch
- Actions: Build production + Auto submit + OTA update

## 📱 Platforms

- ✅ **Android** - APK & AAB
- ✅ **iOS** - Simulator & App Store
- ✅ **Web** - Progressive Web App

## 🛠️ Tech Stack

- **Framework**: React Native 0.79.5
- **Expo**: SDK 53
- **Navigation**: Expo Router
- **Language**: TypeScript
- **Build**: EAS Build
- **Deploy**: EAS Update
- **CI/CD**: GitHub Actions

## �� Checklist hoàn thành

- [x] ✅ Cấu hình EAS Build
- [x] ✅ Cấu hình EAS Update  
- [x] ✅ Tạo channels (production, preview, development)
- [x] ✅ Thiết lập biến môi trường
- [x] ✅ Tạo EAS Secrets
- [x] ✅ Tạo GitHub Actions workflows
- [x] ✅ iOS credentials (tự động)
- [x] ✅ Hướng dẫn Android keystore
- [x] ✅ Scripts hướng dẫn thiết lập
- [x] ✅ Documentation đầy đủ

## 🎯 Next Steps

1. **Tạo Android keystore** (nếu cần)
2. **Thiết lập GitHub Secrets** cho CI/CD
3. **Cấu hình app store credentials** cho submit
4. **Phát triển features** cho app

## 🤝 Contributing

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Tạo Pull Request

## 📄 License

MIT License - xem [LICENSE](LICENSE) file để biết thêm chi tiết.

## 🔗 Links hữu ích

- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [EAS Update](https://docs.expo.dev/eas-update/introduction/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Happy coding! 🎉**
