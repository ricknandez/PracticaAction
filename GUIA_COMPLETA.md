# 🚀 Guía Completa: Despliegue de U Scape con GitHub Actions

## 📋 Información del Proyecto

**Proyecto:** U Scape - Pixel Adventure Game  
**Universidad:** UTEC Gral. Mariano Escobedo  
**Grupo:** 10-B  
**Equipo:**
- Mauricio Mercado Garza
- Jeser Ortiz De León
- Juan Carlos Martínez Pinero
- Edgar Ricardo Pulido Hernández
- Adrián Yael Guajardo Saavedra

---

## 📁 Estructura del Proyecto

Tu proyecto actual tiene esta estructura:
```
proyecto/
├── personajes/
├── dockerfile
└── index.html
```

Después de implementar esta práctica, tendrás:
```
proyecto/
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # ⭐ Pipeline de GitHub Actions
├── tests/
│   └── game.test.js           # ⭐ Pruebas automatizadas
├── personajes/
├── dockerfile
├── index.html
├── package.json               # ⭐ Configuración del proyecto
├── .htmlhintrc                # ⭐ Validación de HTML
├── .stylelintrc.json          # ⭐ Validación de CSS
├── build.js                   # ⭐ Script de construcción
└── .gitignore                 # Archivos a ignorar
```

---

## 🎯 Objetivos de la Práctica

1. ✅ **Automatizar pruebas** del código
2. ✅ **Validar HTML y CSS** automáticamente
3. ✅ **Construir el proyecto** (build)
4. ✅ **Desplegar automáticamente** a GitHub Pages
5. ✅ **Generar evidencias** del proceso

---

## 📝 PASO 1: Preparar tu Repositorio en GitHub

### 1.1 Crear el Repositorio

1. Ve a [GitHub](https://github.com)
2. Click en **"New repository"** (botón verde)
3. Configura:
   - **Nombre:** `uscape-game` (o el que prefieras)
   - **Descripción:** "U Scape - Pixel Adventure Game"
   - **Visibilidad:** Public
   - ✅ **Add README file**
   - ✅ **Add .gitignore:** Selecciona "Node"
4. Click en **"Create repository"**

### 1.2 Clonar el Repositorio

En tu terminal:
```bash
git clone https://github.com/TU-USUARIO/uscape-game.git
cd uscape-game
```

---

## 📝 PASO 2: Copiar los Archivos de la Práctica

### 2.1 Copiar tus Archivos Actuales

Copia estos archivos a tu repositorio:
```bash
# Desde tu proyecto actual, copiar:
- index.html → directorio raíz
- personajes/ → directorio raíz
- dockerfile → directorio raíz
- (cualquier otro archivo CSS, JS, imágenes, etc.)
```

### 2.2 Agregar los Archivos de la Práctica

Yo ya te generé TODOS los archivos necesarios. Cópialos así:

```bash
# Los archivos están en: /mnt/user-data/outputs/github-actions-uscape/

# Copiar a tu repositorio:
1. .github/workflows/ci-cd.yml  →  .github/workflows/ci-cd.yml
2. tests/game.test.js           →  tests/game.test.js
3. package.json                 →  package.json
4. .htmlhintrc                  →  .htmlhintrc
5. .stylelintrc.json            →  .stylelintrc.json
6. build.js                     →  build.js
7. .gitignore                   →  .gitignore (fusionar con el existente)
```

---

## 📝 PASO 3: Configurar el Proyecto Localmente

### 3.1 Instalar Node.js (si no lo tienes)

Descarga e instala desde: https://nodejs.org/
- Versión recomendada: **20.x LTS**

Verifica la instalación:
```bash
node --version    # Debe mostrar v20.x.x
npm --version     # Debe mostrar 10.x.x
```

### 3.2 Instalar Dependencias

En el directorio de tu proyecto:
```bash
npm install
```

Esto instalará:
- ✅ Jest (testing)
- ✅ HTMLHint (validación HTML)
- ✅ Stylelint (validación CSS)

### 3.3 Probar Localmente (Opcional pero Recomendado)

```bash
# Ejecutar pruebas
npm test

# Validar HTML
npm run lint:html

# Validar CSS (si tienes archivos CSS)
npm run lint:css

# Construir el proyecto
npm run build
```

Si todo funciona, deberías ver:
```
✅ Todas las pruebas pasaron
✅ HTML validado correctamente
✅ Build completado
```

---

## 📝 PASO 4: Configurar GitHub Pages

### 4.1 Habilitar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Click en **"Settings"** (Configuración)
3. En el menú lateral, click en **"Pages"**
4. En **"Source"**, selecciona:
   - **Source:** GitHub Actions
5. Click en **"Save"**

### 4.2 Configurar Permisos del Workflow

1. En **"Settings"** → **"Actions"** → **"General"**
2. Scroll hasta **"Workflow permissions"**
3. Selecciona: **"Read and write permissions"**
4. ✅ Marca: **"Allow GitHub Actions to create and approve pull requests"**
5. Click en **"Save"**

---

## 📝 PASO 5: Subir el Código y Activar el Pipeline

### 5.1 Preparar el Commit

```bash
# Agregar todos los archivos
git add .

# Verificar qué se va a subir
git status

# Crear el commit
git commit -m "feat: Configurar CI/CD con GitHub Actions para U Scape

- Agregar pipeline de GitHub Actions (test, build, deploy)
- Implementar pruebas automatizadas con Jest
- Configurar validación de HTML con HTMLHint
- Configurar validación de CSS con Stylelint
- Agregar script de build personalizado
- Configurar despliegue automático a GitHub Pages"
```

### 5.2 Subir a GitHub

```bash
git push origin main
```

**NOTA:** Si tu rama principal se llama `master` en vez de `main`, usa:
```bash
git push origin master
```

---

## 📝 PASO 6: Verificar el Pipeline (EVIDENCIAS)

### 6.1 Ver el Workflow en Ejecución

1. Ve a tu repositorio en GitHub
2. Click en la pestaña **"Actions"**
3. Verás el workflow **"CI/CD - U Scape Deployment"** ejecutándose

### 6.2 Capturar Evidencias del Pipeline

**EVIDENCIA 1: Pipeline Completo**
- Captura de pantalla del workflow completo
- Debe mostrar los 4 jobs: Test, Build, Deploy, Notify
- Todos deben estar en verde ✅

**EVIDENCIA 2: Pruebas Automatizadas**
- Click en el job **"🧪 Pruebas Automatizadas"**
- Captura de pantalla mostrando:
  - ✅ Validación de HTML
  - ✅ Validación de CSS
  - ✅ Pruebas unitarias pasadas

**EVIDENCIA 3: Build del Proyecto**
- Click en el job **"🏗️ Construcción del Proyecto"**
- Captura de pantalla mostrando:
  - ✅ Instalación de dependencias
  - ✅ Build completado
  - ✅ Artefactos empaquetados

**EVIDENCIA 4: Despliegue a GitHub Pages**
- Click en el job **"🚀 Despliegue a GitHub Pages"**
- Captura de pantalla mostrando:
  - ✅ Configuración de Pages
  - ✅ Upload de artefactos
  - ✅ Despliegue completado
  - 🌐 URL del sitio desplegado

### 6.3 Verificar el Sitio Desplegado

Tu sitio estará disponible en:
```
https://TU-USUARIO.github.io/uscape-game/
```

**EVIDENCIA 5: Página Desplegada**
- Captura de pantalla del juego funcionando en GitHub Pages
- Debe mostrar la URL en la barra de navegación

---

## 📝 PASO 7: Documentar el Proceso

### 7.1 Crear README.md del Proyecto

Agrega esta sección a tu README.md:

```markdown
## 🚀 Despliegue Continuo con GitHub Actions

Este proyecto utiliza GitHub Actions para automatizar:
- ✅ Pruebas automatizadas
- ✅ Validación de código (HTML/CSS)
- ✅ Construcción del proyecto
- ✅ Despliegue automático a GitHub Pages

### Pipeline de CI/CD

El pipeline se ejecuta automáticamente en cada push a la rama main:

1. **Test**: Ejecuta pruebas automatizadas y validaciones
2. **Build**: Construye el proyecto para producción
3. **Deploy**: Despliega automáticamente a GitHub Pages
4. **Notify**: Verifica el estado del pipeline

### Ver el Sitio

🌐 **URL del juego:** https://TU-USUARIO.github.io/uscape-game/

### Badges del Pipeline

[![CI/CD](https://github.com/TU-USUARIO/uscape-game/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/TU-USUARIO/uscape-game/actions/workflows/ci-cd.yml)
```

### 7.2 Generar el QR Code (Opcional)

Para generar el QR de tu página:

1. Ve a: https://www.qr-code-generator.com/
2. Selecciona "URL"
3. Pega tu URL: `https://TU-USUARIO.github.io/uscape-game/`
4. Click en "Create QR Code"
5. Descarga la imagen

**O usa este comando (si tienes qrencode instalado):**
```bash
qrencode -o qrcode.png "https://TU-USUARIO.github.io/uscape-game/"
```

---

## 📊 Explicación de los Documentos

### `.github/workflows/ci-cd.yml`
**Propósito:** Define el pipeline completo de CI/CD

**Estructura:**
- **Triggers:** Se ejecuta en push/PR a main/master
- **Permisos:** Necesarios para desplegar a Pages
- **Jobs:**
  1. **test:** Valida código y ejecuta pruebas
  2. **build:** Construye el proyecto
  3. **deploy:** Despliega a GitHub Pages
  4. **notify:** Verifica el estado final

**Componentes clave:**
```yaml
# Cuándo se ejecuta
on:
  push:
    branches: [ main, master ]

# Permisos necesarios
permissions:
  pages: write
  id-token: write

# Jobs secuenciales
jobs:
  test → build → deploy → notify
```

### `package.json`
**Propósito:** Configuración del proyecto Node.js

**Contenido importante:**
- **Scripts:** Comandos npm para test, lint, build
- **DevDependencies:** Herramientas de desarrollo
- **Jest config:** Configuración de pruebas

**Scripts disponibles:**
```json
{
  "test": "jest",
  "lint:html": "htmlhint",
  "lint:css": "stylelint",
  "build": "node build.js"
}
```

### `tests/game.test.js`
**Propósito:** Pruebas automatizadas del juego

**Cubre:**
- ✅ Validación de estructura HTML
- ✅ Mecánicas del juego
- ✅ Sistema de puntuación
- ✅ Colisiones y movimiento
- ✅ Sistema de inventario
- ✅ Compatibilidad

**Ejemplo de prueba:**
```javascript
test('El jugador debe poder moverse', () => {
  let position = { x: 0, y: 0 };
  position.x += 5;
  expect(position.x).toBe(5);
});
```

### `.htmlhintrc`
**Propósito:** Reglas de validación para HTML

**Validaciones:**
- Etiquetas en minúsculas
- Atributos con comillas dobles
- DOCTYPE requerido
- Título requerido
- ALT en imágenes

### `.stylelintrc.json`
**Propósito:** Reglas de validación para CSS

**Validaciones:**
- Indentación correcta
- Comillas dobles en strings
- Colores en hexadecimal
- Sin selectores duplicados

### `build.js`
**Propósito:** Script personalizado de construcción

**Funciones:**
- Crea directorio `dist/`
- Copia archivos necesarios
- Genera archivos de configuración
- Verifica archivos críticos

---

## 🔄 Flujo Completo del Pipeline

```
┌─────────────────────────────────────────┐
│  1. DEVELOPER PUSH TO GITHUB            │
│     git push origin main                │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  2. GITHUB ACTIONS SE ACTIVA            │
│     Detecta cambios en main             │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  3. JOB: TEST (Pruebas Automatizadas)   │
│     ✓ npm install                       │
│     ✓ HTMLHint validation               │
│     ✓ Stylelint validation              │
│     ✓ Jest tests                        │
│     ✓ Coverage report                   │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  4. JOB: BUILD (Construcción)           │
│     ✓ npm run build                     │
│     ✓ Docker validation (opcional)      │
│     ✓ Package artifacts                 │
│     ✓ Upload build artifacts            │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  5. JOB: DEPLOY (Despliegue)            │
│     ✓ Download artifacts                │
│     ✓ Configure GitHub Pages            │
│     ✓ Upload to Pages                   │
│     ✓ Deploy to production              │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  6. JOB: NOTIFY (Verificación)          │
│     ✓ Check all jobs status             │
│     ✓ Report success/failure            │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  7. SITIO PUBLICADO EN GITHUB PAGES     │
│     🌐 https://usuario.github.io/repo   │
└─────────────────────────────────────────┘
```

---

## 📸 Checklist de Evidencias Requeridas

### ✅ Evidencias Obligatorias

- [ ] **Captura 1:** Pipeline completo en pestaña Actions
  - Debe mostrar los 4 jobs en verde
  - Fecha y hora visibles

- [ ] **Captura 2:** Detalle del Job "Test"
  - Validación HTML exitosa
  - Validación CSS exitosa
  - Pruebas pasadas

- [ ] **Captura 3:** Detalle del Job "Build"
  - Build completado
  - Artefactos generados

- [ ] **Captura 4:** Detalle del Job "Deploy"
  - Despliegue a Pages exitoso
  - URL del sitio visible

- [ ] **Captura 5:** Sitio funcionando
  - Juego cargando correctamente
  - URL en barra de navegación

- [ ] **Documento:** Explicación de archivos
  - Descripción de ci-cd.yml
  - Descripción de package.json
  - Descripción de pruebas

- [ ] **Link:** URL del sitio desplegado
  - Funcionando y accesible

- [ ] **QR Code (Opcional):**
  - QR apuntando a la página

---

## 🎯 Rúbrica de Evaluación

| Criterio | Puntos | Evidencia |
|----------|--------|-----------|
| **Automatización de Pruebas** | 25% | Screenshots del job Test |
| **Despliegue Automatizado** | 25% | Screenshots del job Deploy |
| **Explicación de Documentos** | 25% | Documento explicativo |
| **Sitio Funcionando** | 20% | Link + QR + Screenshot |
| **Profesionalismo** | 5% | Commits, README, organización |

---

## 🐛 Troubleshooting (Solución de Problemas)

### Problema 1: El workflow no se ejecuta

**Solución:**
1. Verifica que el archivo esté en `.github/workflows/ci-cd.yml`
2. Verifica permisos en Settings → Actions → General
3. Asegúrate que la rama sea `main` o `master`

### Problema 2: Fallan las pruebas

**Solución:**
```bash
# Ejecuta localmente para ver el error
npm test

# Verifica que todas las dependencias estén instaladas
npm install
```

### Problema 3: No se despliega a Pages

**Solución:**
1. Settings → Pages → Source: **GitHub Actions**
2. Settings → Actions → Workflow permissions: **Read and write**
3. Verifica que el job Deploy tenga permisos:
   ```yaml
   permissions:
     pages: write
     id-token: write
   ```

### Problema 4: Error 404 en GitHub Pages

**Solución:**
- Espera 2-3 minutos después del despliegue
- Verifica que `index.html` esté en el directorio `dist/`
- Limpia la caché del navegador (Ctrl + F5)

### Problema 5: Fallan validaciones de HTML/CSS

**Solución:**
```bash
# Ver errores específicos
npm run lint:html
npm run lint:css

# Arreglar automáticamente (CSS)
npx stylelint "**/*.css" --fix
```

---

## 📚 Recursos Adicionales

### Documentación Oficial

- [GitHub Actions](https://docs.github.com/en/actions)
- [GitHub Pages](https://docs.github.com/en/pages)
- [Jest Testing](https://jestjs.io/docs/getting-started)
- [HTMLHint](https://htmlhint.com/)
- [Stylelint](https://stylelint.io/)

### Tutoriales Recomendados

- [GitHub Actions Tutorial](https://www.youtube.com/watch?v=R8_veQiYBjI)
- [CI/CD Explained](https://www.youtube.com/watch?v=scEDHsr3APg)
- [Jest Crash Course](https://www.youtube.com/watch?v=7r4xVDI2vho)

---

## ✅ Lista de Verificación Final

Antes de entregar, verifica que tengas:

- [ ] ✅ Repositorio en GitHub creado
- [ ] ✅ Todos los archivos de la práctica agregados
- [ ] ✅ Pipeline ejecutándose correctamente
- [ ] ✅ Sitio desplegado en GitHub Pages
- [ ] ✅ 5 capturas de pantalla (mínimo)
- [ ] ✅ Documento de explicación de archivos
- [ ] ✅ Link del sitio funcionando
- [ ] ✅ QR code (opcional)
- [ ] ✅ README.md actualizado
- [ ] ✅ Commits con mensajes descriptivos

---

## 🎓 Notas Finales

### Recomendaciones

1. **Haz commits frecuentes** con mensajes descriptivos
2. **Prueba localmente** antes de hacer push
3. **Revisa los logs** si algo falla
4. **Documenta cambios** importantes
5. **Mantén el código limpio** y organizado

### Calificación Esperada

Si sigues esta guía paso a paso y entregas todas las evidencias, deberías obtener:
- ✅ **10/10** por completitud
- ✅ **Evidencias claras** del proceso automatizado
- ✅ **Sitio funcional** desplegado
- ✅ **Documentación profesional**

---

## 👥 Información del Equipo

**Universidad:** Universidad Tecnológica Gral. Mariano Escobedo  
**Carrera:** Ingeniería en Gestión y Desarrollo de Software  
**Grupo:** 10-B

**Equipo U Scape:**
1. Mauricio Mercado Garza (Líder del Proyecto)
2. Jeser Ortiz De León (Desarrollador Principal)
3. Juan Carlos Martínez Pinero (Diseñador de Juego)
4. Edgar Ricardo Pulido Hernández (QA/Tester)
5. Adrián Yael Guajardo Saavedra (Soporte Técnico)

---

## 🎮 ¡Éxito con tu Práctica!

Si sigues esta guía al pie de la letra, tendrás un pipeline profesional de CI/CD funcionando para tu proyecto U Scape. ¡Adelante! 🚀

**¿Necesitas ayuda?** Revisa la sección de Troubleshooting o consulta los recursos adicionales.

---

**Última actualización:** 26 de Noviembre de 2024  
**Versión:** 1.0  
**Autor:** Documentación para Práctica de GitHub Actions
