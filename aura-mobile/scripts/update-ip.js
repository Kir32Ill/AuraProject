const os = require('os');
const fs = require('fs');
const path = require('path');

const interfaces = os.networkInterfaces();
let localIp = 'localhost';

for (const name of Object.keys(interfaces)) {
  for (const iface of interfaces[name]) {
    if (iface.family === 'IPv4' && !iface.internal) {
      localIp = iface.address;
      break;
    }
  }
}

const configPath = path.join(__dirname, '../constants/Config.ts');
const content = `import { Platform } from 'react-native';

const DEV_IP = '${localIp}'; 

export const API_URL = Platform.select({
  android: \`http://\${DEV_IP}:3001\`,
  ios: \`http://\${DEV_IP}:3001\`,
  default: 'http://localhost:3001',
});
`;

fs.writeFileSync(configPath, content);
console.log(`✅ Config updated with IP: ${localIp}`);