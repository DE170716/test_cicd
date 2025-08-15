#!/usr/bin/env node

/**
 * Script để thiết lập EAS Credentials
 * Chạy: node scripts/setup-credentials.js
 */

console.log('🔐 Thiết lập EAS Credentials...\n');

console.log('📱 Android Credentials:');
console.log('1. Keystore: EAS có thể tự tạo và quản lý keystore');
console.log('2. Hoặc upload keystore có sẵn:');
console.log('   - Tạo keystore: keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000');
console.log('   - Upload: eas credentials --platform android --profile production');
console.log('\n');

console.log('🍎 iOS Credentials:');
console.log('1. Distribution Certificate: EAS có thể tự tạo');
console.log('2. Provisioning Profile: EAS có thể tự tạo');
console.log('3. Hoặc upload có sẵn:');
console.log('   - Certificate (.p12): eas credentials --platform ios --profile production');
console.log('   - Provisioning Profile (.mobileprovision): eas credentials --platform ios --profile production');
console.log('\n');

console.log('🚀 Hướng dẫn thiết lập:');
console.log('\n1. Để EAS tự quản lý (khuyến nghị):');
console.log('   - Chạy build đầu tiên: eas build --profile development --platform android');
console.log('   - EAS sẽ tự tạo credentials cần thiết');
console.log('\n2. Upload credentials có sẵn:');
console.log('   - Android: eas credentials --platform android --profile production');
console.log('   - iOS: eas credentials --platform ios --profile production');
console.log('\n3. Xem credentials hiện tại:');
console.log('   - eas credentials --platform android');
console.log('   - eas credentials --platform ios');

console.log('\n⚠️  Lưu ý:');
console.log('- EAS có thể tự quản lý credentials cho bạn');
console.log('- Nếu có credentials riêng, có thể upload lên');
console.log('- Credentials được mã hóa và lưu trữ an toàn trên EAS');
console.log('- Không cần lưu credentials trong repo');
