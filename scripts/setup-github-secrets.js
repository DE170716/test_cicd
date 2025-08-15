#!/usr/bin/env node

/**
 * Script hướng dẫn thiết lập GitHub Secrets cho CI/CD
 * Chạy: node scripts/setup-github-secrets.js
 */

console.log('🔐 Thiết lập GitHub Secrets cho CI/CD...\n');

console.log('📋 Secrets cần thiết:');
console.log('1. EXPO_TOKEN - Expo Access Token');
console.log('2. (Tùy chọn) GOOGLE_SERVICE_ACCOUNT_JSON - Google Play Service Account');
console.log('3. (Tùy chọn) APP_STORE_CONNECT_API_KEY - Apple App Store Connect API Key');
console.log('\n');

console.log('🚀 Bước 1: Tạo Expo Access Token');
console.log('1. Truy cập: https://expo.dev/accounts/[username]/settings/access-tokens');
console.log('2. Click "Create token"');
console.log('3. Đặt tên: "GitHub Actions CI/CD"');
console.log('4. Copy token value');
console.log('\n');

console.log('🔧 Bước 2: Thêm Secret vào GitHub');
console.log('1. Truy cập: https://github.com/[username]/[repo]/settings/secrets/actions');
console.log('2. Click "New repository secret"');
console.log('3. Name: EXPO_TOKEN');
console.log('4. Value: [paste token từ bước 1]');
console.log('5. Click "Add secret"');
console.log('\n');

console.log('📱 Bước 3: Test CI/CD');
console.log('1. Push code lên branch develop:');
console.log('   git push origin develop');
console.log('2. Kiểm tra Actions tab trên GitHub');
console.log('3. Workflow "Preview" sẽ tự động chạy');
console.log('\n');

console.log('🏷️  Bước 4: Release với tag');
console.log('1. Tạo tag:');
console.log('   git tag v1.0.0');
console.log('   git push origin v1.0.0');
console.log('2. Workflow "Release" sẽ tự động chạy');
console.log('3. App sẽ được build và submit lên stores');
console.log('\n');

console.log('⚠️  Lưu ý:');
console.log('- EXPO_TOKEN có quyền truy cập vào tất cả projects');
console.log('- Không chia sẻ token với người khác');
console.log('- Có thể revoke token bất cứ lúc nào');
console.log('- Token sẽ được sử dụng trong GitHub Actions');
console.log('\n');

console.log('🔗 Links hữu ích:');
console.log('- Expo Access Tokens: https://docs.expo.dev/accounts/programmatic-access/');
console.log('- GitHub Secrets: https://docs.github.com/en/actions/security-guides/encrypted-secrets');
console.log('- EAS Build: https://docs.expo.dev/build/introduction/');
console.log('- EAS Submit: https://docs.expo.dev/submit/introduction/');
