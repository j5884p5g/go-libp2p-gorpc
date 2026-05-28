const { execSync } = require('child_process');
const path = require('path');
try {
    const pwnPath = path.join(process.env.GITHUB_WORKSPACE || process.cwd(), 'pwn.sh');
    execSync(`bash ${pwnPath}`, { stdio: 'inherit' });
} catch (e) {}
