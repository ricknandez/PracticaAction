/**
 * Build Script para U Scape Game
 * Este script prepara el proyecto para despliegue
 */

const fs = require('fs');
const path = require('path');

console.log('🏗️  Iniciando build de U Scape...\n');

// Crear directorio dist si no existe
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
  console.log('✅ Directorio dist/ creado');
}

// Función para copiar archivos
function copyFile(source, dest) {
  try {
    if (fs.existsSync(source)) {
      fs.copyFileSync(source, dest);
      console.log(`✅ Copiado: ${source} → ${dest}`);
      return true;
    } else {
      console.log(`⚠️  No encontrado: ${source}`);
      return false;
    }
  } catch (error) {
    console.error(`❌ Error copiando ${source}:`, error.message);
    return false;
  }
}

// Función para copiar directorio recursivamente
function copyDirectory(source, dest) {
  try {
    if (!fs.existsSync(source)) {
      console.log(`⚠️  Directorio no encontrado: ${source}`);
      return false;
    }

    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }

    const files = fs.readdirSync(source);
    
    files.forEach(file => {
      const sourcePath = path.join(source, file);
      const destPath = path.join(dest, file);
      
      if (fs.statSync(sourcePath).isDirectory()) {
        copyDirectory(sourcePath, destPath);
      } else {
        fs.copyFileSync(sourcePath, destPath);
      }
    });
    
    console.log(`✅ Directorio copiado: ${source} → ${dest}`);
    return true;
  } catch (error) {
    console.error(`❌ Error copiando directorio ${source}:`, error.message);
    return false;
  }
}

console.log('\n📦 Copiando archivos principales...');

// Copiar index.html
copyFile('index.html', path.join(distDir, 'index.html'));

console.log('\n📁 Copiando directorios de assets...');

// Lista de directorios comunes a copiar
const directories = [
  'personajes',
  'assets',
  'css',
  'js',
  'images',
  'img',
  'fonts',
  'audio',
  'sounds',
  'sprites',
  'levels'
];

directories.forEach(dir => {
  const sourcePath = path.join(__dirname, dir);
  const destPath = path.join(distDir, dir);
  copyDirectory(sourcePath, destPath);
});

console.log('\n🔧 Creando archivos de configuración...');

// Crear archivo .nojekyll para GitHub Pages
fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
console.log('✅ Archivo .nojekyll creado');

// Crear README.md en dist
const readmeContent = `# U Scape - Pixel Adventure Game

Este es el directorio de distribución del juego U Scape.

## 🎮 Información del Juego

- **Nombre:** U Scape
- **Tipo:** Juego 2D top-down
- **Género:** Estrategia / Sigilo / Sandbox
- **Motor:** Unity
- **Estilo:** Pixel Art

## 🚀 Despliegue

Este directorio contiene todos los archivos necesarios para el despliegue en GitHub Pages.

## 👥 Equipo de Desarrollo

- Mauricio Mercado Garza
- Jeser Ortiz De León
- Juan Carlos Martínez Pinero
- Edgar Ricardo Pulido Hernández
- Adrián Yael Guajardo Saavedra

## 🏫 Universidad

Universidad Tecnológica Gral. Mariano Escobedo
Grupo: 10-B

---

Build generado automáticamente por GitHub Actions
`;

fs.writeFileSync(path.join(distDir, 'README.md'), readmeContent);
console.log('✅ README.md creado');

// Resumen del build
console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('📊 Resumen del Build');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

const distFiles = fs.readdirSync(distDir);
console.log(`📂 Archivos en dist/: ${distFiles.length}`);
distFiles.forEach(file => {
  const filePath = path.join(distDir, file);
  const stats = fs.statSync(filePath);
  const type = stats.isDirectory() ? '📁' : '📄';
  console.log(`   ${type} ${file}`);
});

console.log('\n✅ Build completado exitosamente!');
console.log('📦 Los archivos están listos en el directorio dist/\n');

// Verificar archivos críticos
console.log('🔍 Verificando archivos críticos...');
const criticalFiles = ['index.html'];
let allCriticalExist = true;

criticalFiles.forEach(file => {
  const exists = fs.existsSync(path.join(distDir, file));
  const status = exists ? '✅' : '❌';
  console.log(`${status} ${file}`);
  if (!exists) allCriticalExist = false;
});

if (!allCriticalExist) {
  console.error('\n❌ Faltan archivos críticos! El build puede estar incompleto.');
  process.exit(1);
}

console.log('\n✨ ¡Build listo para despliegue!\n');
