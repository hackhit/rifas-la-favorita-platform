
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Iniciando verificación pre-producción...');

const steps = [
  {
    name: '1. Verificación de Tipos (TypeScript)',
    command: 'npx tsc --noEmit',
    errorMessage: '❌ Error en tipos TypeScript. Revisa los errores arriba.'
  },
  {
    name: '2. Verificación de Linting (ESLint)',
    command: 'npx eslint . --max-warnings 0',
    errorMessage: '❌ Error de Linting. Corre `npm run lint:fix`.'
  },
  {
    name: '3. Prueba de Construcción (Vite Build)',
    command: 'npx vite build',
    errorMessage: '❌ El build falló. Revisa la configuración de Vite.'
  }
];

let hasError = false;

for (const step of steps) {
  console.log(`\nTesting: ${step.name}...`);
  try {
    execSync(step.command, { stdio: 'inherit' });
    console.log(`✅ ${step.name} PASÓ`);
  } catch (error) {
    console.error(step.errorMessage);
    hasError = true;
    break;
  }
}

if (hasError) {
  console.error('\n⛔ LA VERIFICACIÓN FALLÓ. NO DESPLEGAR A PRODUCCIÓN.');
  process.exit(1);
} else {
  console.log('\n🎉 ¡TODO CORRECTO! El proyecto está listo para desplegar. 🚀');
  process.exit(0);
}
