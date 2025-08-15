#!/usr/bin/env node

/**
 * Script để tạo keystore cho Android
 * Chạy: node scripts/create-keystore.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔑 Tạo Android Keystore...\n');

// Kiểm tra xem có Java/OpenJDK không
try {
  execSync('java -version', { stdio: 'ignore' });
  console.log('✅ Java đã được cài đặt');
} catch (error) {
  console.log('❌ Java chưa được cài đặt');
  console.log('📥 Tải Java từ: https://adoptium.net/');
  console.log('Hoặc sử dụng online keystore generator: https://keystore.online/');
  process.exit(1);
}

// Tạo keystore
const keystorePath = path.join(__dirname, '..', 'my-release-key.keystore');
const alias = 'my-key-alias';
const password = 'my-keystore-password';
const keyPassword = 'my-key-password';

try {
  const command = `keytool -genkey -v -keystore "${keystorePath}" -alias ${alias} -keyalg RSA -keysize 2048 -validity 10000 -storepass ${password} -keypass ${keyPassword} -dname "CN=MyApp, OU=Development, O=MyCompany, L=MyCity, S=MyState, C=VN"`;
  
  console.log('🔧 Đang tạo keystore...');
  execSync(command, { stdio: 'inherit' });
  
  console.log('\n✅ Keystore đã được tạo thành công!');
  console.log(`📁 Vị trí: ${keystorePath}`);
  console.log(`🔑 Alias: ${alias}`);
  console.log(`🔒 Store password: ${password}`);
  console.log(`🔐 Key password: ${keyPassword}`);
  
  console.log('\n📝 Bước tiếp theo:');
  console.log('1. Upload keystore lên EAS:');
  console.log('   eas credentials --platform android --profile production');
  console.log('2. Hoặc build với keystore local:');
  console.log('   eas build --profile production --platform android --local');
  
} catch (error) {
  console.log('❌ Lỗi khi tạo keystore:', error.message);
  console.log('\n💡 Giải pháp thay thế:');
  console.log('1. Sử dụng online keystore generator: https://keystore.online/');
  console.log('2. Tải Java Development Kit (JDK)');
  console.log('3. Hoặc để EAS tự quản lý keystore (khuyến nghị)');
}
