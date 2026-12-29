const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const indexFile = path.join(buildDir, 'index.html');
const notFoundFile = path.join(buildDir, '404.html');

if (!fs.existsSync(indexFile)) {
    console.error('build/index.html not found. Run "npm run build" first.');
    process.exit(1);
}

fs.copyFileSync(indexFile, notFoundFile);
console.log('Created build/404.html from build/index.html');
