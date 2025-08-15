#!/usr/bin/env node

/**
 * Script hướng dẫn tạo keystore
 * Chạy: node scripts/setup-keystore.js
 */

console.log('🔑 Hướng dẫn tạo Android Keystore...\n');

console.log('📋 Thông tin cần thiết:');
console.log('- Keystore password: my-keystore-password');
console.log('- Key alias: my-key-alias');
console.log('- Key password: my-key-password');
console.log('- Validity: 10000 days');
console.log('- Algorithm: RSA');
console.log('- Key size: 2048 bits');
console.log('\n');

console.log('🌐 Cách 1: Sử dụng online keystore generator');
console.log('1. Truy cập: https://keystore.online/');
console.log('2. Điền thông tin:');
console.log('   - Keystore password: my-keystore-password');
console.log('   - Key alias: my-key-alias');
console.log('   - Key password: my-key-password');
console.log('   - Validity: 10000');
console.log('   - Algorithm: RSA');
console.log('   - Key size: 2048');
console.log('3. Tải file keystore về');
console.log('4. Đặt tên: my-release-key.keystore');
console.log('\n');

console.log('💻 Cách 2: Sử dụng Java keytool (nếu có Java)');
console.log('1. Mở terminal/command prompt');
console.log('2. Chạy lệnh:');
console.log('   keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000');
console.log('3. Nhập password: my-keystore-password');
console.log('4. Nhập thông tin DN (có thể để mặc định)');
console.log('\n');

console.log('📤 Upload keystore lên EAS:');
console.log('1. Đặt file keystore trong thư mục gốc project');
console.log('2. Chạy lệnh:');
console.log('   eas credentials --platform android --profile production');
console.log('3. Chọn "Upload keystore"');
console.log('4. Chọn file my-release-key.keystore');
console.log('5. Nhập password: my-keystore-password');
console.log('6. Nhập alias: my-key-alias');
console.log('7. Nhập key password: my-key-password');
console.log('\n');

console.log('🚀 Sau khi upload keystore:');
console.log('1. Build development:');
console.log('   eas build --profile development --platform android --non-interactive');
console.log('2. Build production:');
console.log('   eas build --profile production --platform android --non-interactive');
console.log('\n');

console.log('⚠️  Lưu ý:');
console.log('- Lưu trữ thông tin keystore an toàn');
console.log('- Không commit keystore vào git');
console.log('- Backup keystore để tránh mất');
console.log('- EAS sẽ mã hóa và lưu trữ keystore an toàn');
