#!/usr/bin/env node

/**
 * Script để thiết lập EAS Secrets
 * Chạy: node scripts/setup-secrets.js
 */

const { execSync } = require('child_process');

console.log('🔐 Thiết lập EAS Secrets...\n');

const secrets = [
  { name: 'API_KEY', description: 'API Key cho production' },
  { name: 'DATABASE_URL', description: 'Database connection string' },
  { name: 'STRIPE_SECRET_KEY', description: 'Stripe secret key' },
  { name: 'SENTRY_DSN', description: 'Sentry DSN cho error tracking' },
];

console.log('Các secrets cần thiết lập:');
secrets.forEach((secret, index) => {
  console.log(`${index + 1}. ${secret.name} - ${secret.description}`);
});

console.log('\n📝 Hướng dẫn thiết lập:');
console.log('1. Tạo secret cho project (lệnh mới):');
console.log('   eas env:create --scope project --name API_KEY --value "your_actual_api_key"');
console.log('\n2. Tạo secret cho account (chia sẻ với team):');
console.log('   eas env:create --scope account --name API_KEY --value "your_actual_api_key"');
console.log('\n3. Xem danh sách secrets:');
console.log('   eas env:list');
console.log('\n4. Xóa secret:');
console.log('   eas env:delete --scope project --name API_KEY');

console.log('\n⚠️  Lưu ý:');
console.log('- Scope "project": chỉ áp dụng cho project hiện tại');
console.log('- Scope "account": áp dụng cho tất cả projects trong account');
console.log('- Không commit file .env vào git');
console.log('- Sử dụng EAS Secrets cho production, .env cho development');
