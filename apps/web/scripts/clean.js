import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const dirsToRemove = ['dist', '.output'];

console.log('🧹 Cleaning build artifacts...');

dirsToRemove.forEach(dir => {
  const fullPath = path.join(rootDir, dir);
  if (fs.existsSync(fullPath)) {
    try {
      fs.rmSync(fullPath, { recursive: true, force: true });
      console.log(`✅ Removed: ${dir}`);
    } catch (err) {
      console.error(`❌ Error removing ${dir}:`, err);
      process.exit(1);
    }
  } else {
    console.log(`ℹ️  ${dir} already clean.`);
  }
});
console.log('✨ Clean complete.');
