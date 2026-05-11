import dotenv from 'dotenv';
import path from 'path';

// Fix for older Node.js versions where 'crypto' is not global (needed by MongoDB driver)
if (typeof (global as any).crypto === 'undefined') {
  try {
    (global as any).crypto = require('node:crypto');
  } catch (e) {
    (global as any).crypto = require('crypto');
  }
}

console.log(`[DEPLOYMENT] Starting initialization...`);
console.log(`[DEPLOYMENT] CWD: ${process.cwd()}`);

const potentialPaths = [
  path.join(process.cwd(), '.env'),
  path.join(process.cwd(), 'server/.env'),
  path.join(__dirname, '../../.env'),
  path.join(__dirname, '../.env')
];

for (const p of potentialPaths) {
  const result = dotenv.config({ path: p });
  if (!result.error) {
    console.log(`[DEPLOYMENT] SUCCESS: Loaded .env from ${p}`);
    break;
  }
}

console.log('[DEPLOYMENT] Environment Check:');
console.log('- PORT:', process.env.PORT || '5000 (default)');
console.log('- CLOUDINARY:', process.env.CLOUDINARY_CLOUD_NAME || 'MISSING');
