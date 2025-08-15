#!/usr/bin/env node

/**
 * Script hướng dẫn deploy app lên App Store
 * Chạy: node scripts/deploy-to-store.js
 */

console.log('🚀 Hướng dẫn deploy app lên App Store...\n');

console.log('📋 Yêu cầu trước khi deploy:');
console.log('1. Apple Developer Account ($99/năm)');
console.log('2. Google Play Console Account ($25 một lần)');
console.log('3. App đã được test kỹ');
console.log('4. App metadata (tên, mô tả, icon, screenshots)');
console.log('\n');

console.log('🍎 iOS App Store:');
console.log('1. Cấu hình credentials:');
console.log('   eas credentials --platform ios --profile production');
console.log('2. Build production:');
console.log('   eas build --profile production --platform ios');
console.log('3. Submit lên App Store:');
console.log('   eas submit --platform ios --latest');
console.log('4. Hoặc auto-submit:');
console.log('   eas build --profile production --platform ios --auto-submit');
console.log('\n');

console.log('🤖 Google Play Store:');
console.log('1. Tạo keystore:');
console.log('   npm run setup-keystore');
console.log('2. Upload keystore lên EAS:');
console.log('   eas credentials --platform android --profile production');
console.log('3. Build production:');
console.log('   eas build --profile production --platform android');
console.log('4. Submit lên Play Store:');
console.log('   eas submit --platform android --latest');
console.log('\n');

console.log('📱 Cách test app trước khi deploy:');
console.log('1. Development build:');
console.log('   eas build --profile development --platform ios');
console.log('2. Preview build:');
console.log('   eas build --profile preview --platform all');
console.log('3. Test trên thiết bị thật');
console.log('4. Test OTA updates');
console.log('\n');

console.log('🎯 Workflow hoàn chỉnh:');
console.log('1. Phát triển app (npm start)');
console.log('2. Test development build');
console.log('3. Test preview build');
console.log('4. Build production');
console.log('5. Submit lên stores');
console.log('6. Publish OTA updates');
console.log('\n');

console.log('⚠️  Lưu ý quan trọng:');
console.log('- App Store review mất 1-7 ngày');
console.log('- Google Play review mất 1-3 ngày');
console.log('- Cần có Apple Developer Account để submit iOS');
console.log('- Cần có Google Play Console để submit Android');
console.log('- App phải tuân thủ guidelines của stores');
console.log('\n');

console.log('🔗 Links hữu ích:');
console.log('- Apple Developer: https://developer.apple.com/');
console.log('- Google Play Console: https://play.google.com/console');
console.log('- App Store Guidelines: https://developer.apple.com/app-store/review/guidelines/');
console.log('- Play Store Policies: https://play.google.com/about/developer-content-policy/');
console.log('- EAS Submit: https://docs.expo.dev/submit/introduction/');
