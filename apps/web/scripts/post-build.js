import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const outputDir = path.join(rootDir, '.output');
const serverOutput = path.join(outputDir, 'server');
const instrumentSource = path.join(rootDir, 'instrument.server.mjs');

console.log('🏗️  Starting Post-Build Artifact Assembly...');

// 1. Ensure clean .output directory
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 2. recursive copy function
function copyRecursiveSync(src, dest) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach((child) => {
      copyRecursiveSync(path.join(src, child), path.join(dest, child));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

// 3. Move 'dist' content to '.output'
// Docker expects .output to contain the app
if (fs.existsSync(distDir)) {
    console.log('📦 Moving build artifacts from dist/ to .output/...');
    copyRecursiveSync(distDir, outputDir);
} else {
    console.error('❌ Error: dist/ directory not found. Build failed?');
    process.exit(1);
}

// 4. Inject Instrument File (Sentry)
if (fs.existsSync(instrumentSource)) {
    if (!fs.existsSync(serverOutput)) fs.mkdirSync(serverOutput, { recursive: true });
    fs.copyFileSync(instrumentSource, path.join(serverOutput, 'instrument.server.mjs'));
    console.log('✅ Injected instrument.server.mjs');
}

console.log('✨ Production Artifacts Assemble in .output/');

