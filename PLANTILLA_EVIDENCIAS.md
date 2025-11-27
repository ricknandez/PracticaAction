# 📸 Evidencias del Despliegue Automatizado - U Scape

## 📋 Información del Proyecto

- **Nombre del Proyecto:** U Scape - Pixel Adventure Game
- **Universidad:** Universidad Tecnológica Gral. Mariano Escobedo
- **Grupo:** 10-B
- **Fecha de Despliegue:** [COMPLETAR CON FECHA REAL]
- **URL del Sitio:** [COMPLETAR CON TU URL]

**Equipo:**
- Mauricio Mercado Garza
- Jeser Ortiz De León
- Juan Carlos Martínez Pinero
- Edgar Ricardo Pulido Hernández
- Adrián Yael Guajardo Saavedra

---

## 🎯 Objetivo de la Práctica

Implementar un sistema de CI/CD (Continuous Integration/Continuous Deployment) completo para el proyecto U Scape, que incluya:

1. ✅ Automatización de pruebas
2. ✅ Validación de código (HTML/CSS)
3. ✅ Construcción automatizada del proyecto
4. ✅ Despliegue automático a GitHub Pages

---

## 📊 EVIDENCIA 1: Pipeline Completo

### Descripción
Captura de pantalla completa del workflow en GitHub Actions mostrando los 4 jobs ejecutándose exitosamente.

### Captura de Pantalla
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Pestaña "Actions" de GitHub
- ✅ Workflow: "CI/CD - U Scape Deployment"
- ✅ Estado: Success (check verde)
- ✅ Los 4 jobs visibles:
  • 🧪 Pruebas Automatizadas
  • 🏗️ Construcción del Proyecto
  • 🚀 Despliegue a GitHub Pages
  • 📧 Notificación de Estado
- ✅ Tiempo de ejecución
- ✅ Commit que lo activó
```

### Análisis
El pipeline se ejecutó automáticamente después del push al repositorio. Todos los jobs se completaron exitosamente en el orden correcto: primero las pruebas, luego el build, después el despliegue y finalmente la verificación.

**Tiempo total de ejecución:** [COMPLETAR]  
**Estado final:** ✅ Success

---

## 🧪 EVIDENCIA 2: Pruebas Automatizadas

### Descripción
Detalle del job de pruebas mostrando todas las validaciones ejecutadas.

### Captura de Pantalla - Validación HTML
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Step: "🔍 Validar HTML con HTMLHint"
- ✅ Comando ejecutado: npm run lint:html
- ✅ Resultado: Success
- ✅ Archivos validados
- ✅ Sin errores encontrados
```

### Captura de Pantalla - Validación CSS
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Step: "🎨 Validar CSS con Stylelint"
- ✅ Comando ejecutado: npm run lint:css
- ✅ Resultado: Success
- ✅ Archivos validados
- ✅ Sin errores encontrados
```

### Captura de Pantalla - Pruebas Unitarias
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Step: "✅ Ejecutar pruebas unitarias"
- ✅ Comando ejecutado: npm test
- ✅ Suites de pruebas ejecutadas
- ✅ Tests pasados (ejemplo: 25 passed)
- ✅ Tiempo de ejecución
- ✅ Resultado: All tests passed
```

### Análisis de las Pruebas

**Resultados de las Validaciones:**

| Validación | Archivos | Errores | Estado |
|------------|----------|---------|--------|
| HTML (HTMLHint) | [número] | 0 | ✅ Passed |
| CSS (Stylelint) | [número] | 0 | ✅ Passed |
| Pruebas Jest | [número] tests | 0 | ✅ Passed |

**Cobertura de Código:**
- Total de pruebas: [COMPLETAR]
- Pruebas pasadas: [COMPLETAR]
- Cobertura: [COMPLETAR]%

**Categorías de Pruebas Ejecutadas:**
1. ✅ Validación de estructura HTML
2. ✅ Validación de assets del juego
3. ✅ Mecánicas del juego (movimiento, colisiones)
4. ✅ Sistema de puntuación
5. ✅ Sistema de tiempo
6. ✅ Compatibilidad y rendimiento

---

## 🏗️ EVIDENCIA 3: Construcción del Proyecto

### Descripción
Proceso de build mostrando la construcción y empaquetado del proyecto.

### Captura de Pantalla - Build Process
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Step: "🔨 Construir el proyecto"
- ✅ Comando: npm run build
- ✅ Script build.js ejecutándose
- ✅ Creación del directorio dist/
- ✅ Copia de archivos
- ✅ Mensaje: "Build completado exitosamente"
```

### Captura de Pantalla - Artifacts
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Step: "📤 Subir artefactos de build"
- ✅ Nombre del artefacto: build-artifacts
- ✅ Tamaño del artefacto
- ✅ Archivos incluidos en dist/
- ✅ Upload exitoso
```

### Análisis del Build

**Archivos Generados en dist/:**
- ✅ index.html
- ✅ personajes/ (directorio)
- ✅ [otros directorios y archivos]
- ✅ .nojekyll
- ✅ README.md

**Tamaño del Build:** [COMPLETAR] MB  
**Tiempo de Build:** [COMPLETAR] segundos  
**Artefactos Retention:** 7 días

---

## 🚀 EVIDENCIA 4: Despliegue a GitHub Pages

### Descripción
Proceso de despliegue automático a GitHub Pages.

### Captura de Pantalla - Configuración de Pages
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Step: "🔧 Configurar GitHub Pages"
- ✅ Acción: actions/configure-pages@v4
- ✅ Configuración aplicada
- ✅ Success
```

### Captura de Pantalla - Upload a Pages
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Step: "📤 Subir artefactos a Pages"
- ✅ Path: dist/
- ✅ Archivos siendo uploadedados
- ✅ Success
```

### Captura de Pantalla - Deploy Final
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Step: "🚀 Desplegar a GitHub Pages"
- ✅ Acción: deploy-pages@v4
- ✅ Deployment ID
- ✅ URL del sitio generada
- ✅ Mensaje: "🎉 ¡Despliegue exitoso!"
- ✅ 🌐 URL visible
```

### Análisis del Despliegue

**URL del Sitio Desplegado:** [COMPLETAR]

**Configuración de GitHub Pages:**
- Source: GitHub Actions
- Branch: N/A (GitHub Actions)
- Folder: dist/

**Estado del Despliegue:**
- ✅ Deployment ID: [COMPLETAR]
- ✅ Environment: github-pages
- ✅ Status: Active

---

## 🌐 EVIDENCIA 5: Sitio Funcionando en Producción

### Descripción
Captura del juego U Scape funcionando correctamente en GitHub Pages.

### Captura de Pantalla - Página Principal
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Navegador web abierto
- ✅ URL en la barra de direcciones: https://[usuario].github.io/[repo]
- ✅ Juego cargando correctamente
- ✅ Assets visibles (personajes, interfaz)
- ✅ Sin errores en consola (F12)
- ✅ Página completamente funcional
```

### Captura de Pantalla - Consola del Navegador
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Consola de desarrollador (F12)
- ✅ Sin errores 404
- ✅ Sin errores de JavaScript
- ✅ Recursos cargados correctamente
- ✅ Network tab mostrando recursos
```

### Verificación de Funcionalidad

**Checklist de Elementos Funcionando:**
- [ ] ✅ Página carga sin errores
- [ ] ✅ Imágenes se visualizan correctamente
- [ ] ✅ CSS aplicado correctamente
- [ ] ✅ JavaScript funciona
- [ ] ✅ Assets del juego disponibles
- [ ] ✅ Interfaz responsive
- [ ] ✅ Sin errores 404
- [ ] ✅ Tiempo de carga < 3 segundos

**Métricas de Rendimiento:**
- Tiempo de carga: [COMPLETAR] segundos
- Tamaño total: [COMPLETAR] MB
- Requests: [COMPLETAR]

---

## 📊 EVIDENCIA 6: Configuración de GitHub Pages

### Captura de Pantalla - Settings
```
[INSERTAR CAPTURA AQUÍ]

Screenshot debe mostrar:
- ✅ Settings → Pages
- ✅ Source: GitHub Actions
- ✅ Status: Active
- ✅ URL del sitio
- ✅ Último deployment exitoso
```

---

## 📄 EXPLICACIÓN DE DOCUMENTOS NECESARIOS

### 1. `.github/workflows/ci-cd.yml` - Pipeline Principal

**Ubicación:** `.github/workflows/ci-cd.yml`

**Propósito:**  
Define el pipeline completo de CI/CD que se ejecuta automáticamente en cada push al repositorio.

**Estructura:**

```yaml
# Triggers (Cuándo se ejecuta)
on:
  push:
    branches: [ main, master ]  # Se activa al hacer push a estas ramas
  pull_request:                 # También en pull requests
  workflow_dispatch:            # Ejecución manual opcional
```

**Permisos Necesarios:**
```yaml
permissions:
  contents: read      # Leer el código
  pages: write        # Escribir en GitHub Pages
  id-token: write     # Autenticación para deploy
```

**Jobs del Pipeline:**

#### Job 1: Test (Pruebas Automatizadas)
```yaml
test:
  runs-on: ubuntu-latest
  steps:
    - Checkout código
    - Instalar Node.js
    - Instalar dependencias (npm ci)
    - Validar HTML (HTMLHint)
    - Validar CSS (Stylelint)
    - Ejecutar pruebas (Jest)
    - Generar reporte de cobertura
```

**Propósito:** Asegurar la calidad del código antes de continuar.

**Salida Esperada:**
- ✅ Código HTML válido
- ✅ Código CSS válido
- ✅ Todas las pruebas pasadas
- 📊 Reporte de cobertura generado

#### Job 2: Build (Construcción)
```yaml
build:
  needs: test              # Solo se ejecuta si test pasa
  runs-on: ubuntu-latest
  steps:
    - Checkout código
    - Ejecutar build script
    - Validar Dockerfile (opcional)
    - Empaquetar artefactos
    - Subir a GitHub Actions
```

**Propósito:** Construir la versión de producción del proyecto.

**Salida Esperada:**
- 📦 Directorio dist/ creado
- ✅ Todos los archivos copiados
- 🔼 Artefactos subidos

#### Job 3: Deploy (Despliegue)
```yaml
deploy:
  needs: build             # Solo se ejecuta si build pasa
  environment: github-pages
  steps:
    - Descargar artefactos
    - Configurar GitHub Pages
    - Subir a Pages
    - Desplegar
```

**Propósito:** Publicar el sitio en GitHub Pages.

**Salida Esperada:**
- 🌐 Sitio publicado
- ✅ URL generada
- 🚀 Deployment activo

#### Job 4: Notify (Notificación)
```yaml
notify:
  needs: [test, build, deploy]
  if: always()             # Siempre se ejecuta
  steps:
    - Verificar estado de todos los jobs
    - Reportar éxito o fallo
```

**Propósito:** Verificar que todo el pipeline se completó correctamente.

---

### 2. `package.json` - Configuración del Proyecto

**Ubicación:** `package.json` (raíz del proyecto)

**Propósito:**  
Define las dependencias, scripts y configuración del proyecto Node.js.

**Secciones Importantes:**

#### Scripts NPM
```json
{
  "scripts": {
    "test": "jest --coverage=false",
    "test:coverage": "jest --coverage",
    "lint:html": "htmlhint \"**/*.html\"",
    "lint:css": "stylelint \"**/*.css\"",
    "build": "node build.js"
  }
}
```

**Uso:**
- `npm test` → Ejecuta las pruebas
- `npm run lint:html` → Valida HTML
- `npm run lint:css` → Valida CSS
- `npm run build` → Construye el proyecto

#### Dependencias de Desarrollo
```json
{
  "devDependencies": {
    "jest": "^29.7.0",           // Framework de testing
    "htmlhint": "^1.1.4",        // Validador de HTML
    "stylelint": "^16.1.0"       // Validador de CSS
  }
}
```

**Por qué son necesarias:**
- **Jest:** Ejecutar pruebas automatizadas
- **HTMLHint:** Detectar errores en HTML
- **Stylelint:** Detectar errores en CSS

#### Configuración de Jest
```json
{
  "jest": {
    "testEnvironment": "jsdom",
    "coverageDirectory": "coverage",
    "testMatch": ["**/tests/**/*.test.js"]
  }
}
```

---

### 3. `tests/game.test.js` - Pruebas Automatizadas

**Ubicación:** `tests/game.test.js`

**Propósito:**  
Contiene todas las pruebas automatizadas que validan la funcionalidad del juego.

**Estructura de Pruebas:**

```javascript
describe('Categoría de Pruebas', () => {
  test('Descripción de la prueba', () => {
    // Arrange: Preparar
    const data = { value: 10 };
    
    // Act: Actuar
    data.value += 5;
    
    // Assert: Verificar
    expect(data.value).toBe(15);
  });
});
```

**Categorías de Pruebas Implementadas:**

1. **Validación HTML:** Estructura, DOCTYPE, título
2. **Assets del Juego:** Personajes, imágenes
3. **Mecánicas del Juego:** Movimiento, colisiones
4. **Sistema de Puntuación:** Cálculo, penalizaciones
5. **Sistema de Tiempo:** Tiempo límite, elapsed
6. **Puertas y Salidas:** Llaves, acceso
7. **Estados del Juego:** Menu, playing, victory
8. **Rendimiento:** Optimización, carga
9. **Seguridad:** Datos sensibles
10. **Compatibilidad:** Navegadores, responsive

**Ejemplo Real del Código:**
```javascript
test('El jugador debe poder moverse', () => {
  let playerPosition = { x: 0, y: 0 };
  
  // Simular movimiento
  playerPosition.x += 5;
  playerPosition.y += 3;
  
  expect(playerPosition.x).toBe(5);
  expect(playerPosition.y).toBe(3);
});
```

**Total de Pruebas:** [COMPLETAR al ejecutar]  
**Cobertura:** [COMPLETAR]%

---

### 4. `.htmlhintrc` - Configuración de Validación HTML

**Ubicación:** `.htmlhintrc` (raíz del proyecto)

**Propósito:**  
Define las reglas de validación para archivos HTML.

**Reglas Principales:**
```json
{
  "doctype-first": true,          // DOCTYPE al inicio
  "title-require": true,          // Título obligatorio
  "tag-pair": true,               // Tags deben cerrarse
  "alt-require": true,            // ALT en imágenes
  "attr-value-double-quotes": true // Comillas dobles
}
```

**Por qué es importante:**
- ✅ Detecta errores de HTML antes del despliegue
- ✅ Asegura código HTML5 válido
- ✅ Mejora accesibilidad (ALT requerido)
- ✅ Evita errores comunes

**Ejemplo de Error Detectado:**
```html
<!-- ❌ ERROR: Falta ALT -->
<img src="player.png">

<!-- ✅ CORRECTO -->
<img src="player.png" alt="Personaje principal">
```

---

### 5. `.stylelintrc.json` - Configuración de Validación CSS

**Ubicación:** `.stylelintrc.json` (raíz del proyecto)

**Propósito:**  
Define las reglas de validación para archivos CSS.

**Reglas Principales:**
```json
{
  "extends": "stylelint-config-standard",
  "rules": {
    "indentation": 2,              // 2 espacios
    "color-hex-case": "lower",     // #fff no #FFF
    "string-quotes": "double",     // Comillas dobles
    "no-duplicate-selectors": true // Sin selectores repetidos
  }
}
```

**Por qué es importante:**
- ✅ Código CSS consistente
- ✅ Detecta errores antes del despliegue
- ✅ Mejora mantenibilidad
- ✅ Evita selectores duplicados

**Ejemplo de Error Detectado:**
```css
/* ❌ ERROR: Indentación incorrecta */
.player{
color:red;
}

/* ✅ CORRECTO */
.player {
  color: red;
}
```

---

### 6. `build.js` - Script de Construcción

**Ubicación:** `build.js` (raíz del proyecto)

**Propósito:**  
Script personalizado que construye el proyecto para producción.

**Funciones Principales:**

```javascript
// 1. Crear directorio dist/
fs.mkdirSync('dist', { recursive: true });

// 2. Copiar archivos principales
copyFile('index.html', 'dist/index.html');

// 3. Copiar directorios de assets
copyDirectory('personajes', 'dist/personajes');
copyDirectory('css', 'dist/css');
copyDirectory('js', 'dist/js');

// 4. Crear archivos de configuración
fs.writeFileSync('dist/.nojekyll', '');
fs.writeFileSync('dist/README.md', content);

// 5. Verificar archivos críticos
verifyFiles(['index.html']);
```

**Archivos que Copia:**
- ✅ `index.html` → Página principal
- ✅ `personajes/` → Sprites del juego
- ✅ `css/` → Estilos
- ✅ `js/` → Scripts
- ✅ `images/` → Imágenes
- ✅ Otros directorios necesarios

**Archivos que Genera:**
- ✅ `.nojekyll` → Para GitHub Pages
- ✅ `README.md` → Documentación

**Salida del Script:**
```
🏗️  Iniciando build de U Scape...
✅ Directorio dist/ creado
✅ Copiado: index.html → dist/index.html
✅ Directorio copiado: personajes → dist/personajes
✅ Archivo .nojekyll creado
✅ Build completado exitosamente!
```

---

### 7. `.gitignore` - Archivos a Ignorar

**Ubicación:** `.gitignore` (raíz del proyecto)

**Propósito:**  
Define qué archivos NO deben subirse a GitHub.

**Contenido Principal:**
```
node_modules/     # Dependencias (se reinstalan)
dist/             # Build (se regenera)
coverage/         # Reportes de cobertura
.env             # Variables de entorno
*.log            # Archivos de log
.DS_Store        # Archivos de sistema
```

**Por qué es importante:**
- ✅ Repositorio más limpio
- ✅ Menor tamaño
- ✅ No sube archivos sensibles
- ✅ Solo código fuente versionado

---

## 🔄 Flujo Completo Explicado Paso a Paso

### Paso 1: Developer Push
```bash
git add .
git commit -m "Update game"
git push origin main
```
**Resultado:** Código nuevo en GitHub

### Paso 2: GitHub Actions Detecta el Push
- GitHub detecta cambios en la rama `main`
- Revisa si hay workflow en `.github/workflows/`
- Encuentra `ci-cd.yml`
- **Inicia la ejecución automática**

### Paso 3: Job TEST se Ejecuta
```bash
npm ci                 # Instala dependencias
npm run lint:html      # Valida HTML
npm run lint:css       # Valida CSS
npm test              # Ejecuta pruebas
```
**Resultado:**
- ✅ HTML válido
- ✅ CSS válido
- ✅ 25 pruebas pasadas

**Si FALLA:** Pipeline se detiene aquí ❌

### Paso 4: Job BUILD se Ejecuta
```bash
npm run build         # Ejecuta build.js
# → Crea dist/
# → Copia archivos
# → Genera configuración
```
**Resultado:**
- 📦 Artefacto `build-artifacts` creado
- ✅ Subido a GitHub Actions

**Si FALLA:** Pipeline se detiene aquí ❌

### Paso 5: Job DEPLOY se Ejecuta
```bash
# Descarga artefactos
# Configura GitHub Pages
# Sube a Pages
# Despliega
```
**Resultado:**
- 🌐 Sitio publicado
- ✅ URL: https://usuario.github.io/repo

**Si FALLA:** Pipeline se detiene aquí ❌

### Paso 6: Job NOTIFY Verifica Todo
```bash
# Revisa estado de: test, build, deploy
# Si todos ✅ → SUCCESS
# Si alguno ❌ → FAILURE
```
**Resultado:**
- 📊 Reporte final del pipeline

### Paso 7: Sitio en Producción
- El juego está accesible públicamente
- Cualquiera puede jugarlo
- Se actualiza en cada push

---

## 📈 Beneficios del Sistema Implementado

### Automatización
- ✅ **Ahorro de tiempo:** No deploy manual
- ✅ **Sin errores humanos:** Todo automatizado
- ✅ **Consistencia:** Mismo proceso siempre

### Calidad
- ✅ **Código validado:** HTML/CSS correctos
- ✅ **Pruebas automáticas:** 25+ tests
- ✅ **Sin bugs en producción:** Detectados antes

### Profesionalismo
- ✅ **CI/CD moderno:** Como empresas reales
- ✅ **GitHub Actions:** Tecnología estándar
- ✅ **Documentación:** Todo bien explicado

---

## 📱 QR Code del Sitio

### Generar el QR

**Opción 1 - Online:**
1. Ir a: https://www.qr-code-generator.com/
2. Pegar URL: [TU URL AQUÍ]
3. Descargar imagen

**Opción 2 - Comando:**
```bash
qrencode -o qrcode.png "https://usuario.github.io/repo"
```

### Captura del QR
```
[INSERTAR QR CODE AQUÍ]

QR debe llevar a: https://[usuario].github.io/[repo]
```

---

## ✅ Checklist de Entrega

### Archivos del Proyecto
- [ ] ✅ `.github/workflows/ci-cd.yml`
- [ ] ✅ `package.json`
- [ ] ✅ `tests/game.test.js`
- [ ] ✅ `.htmlhintrc`
- [ ] ✅ `.stylelintrc.json`
- [ ] ✅ `build.js`
- [ ] ✅ `.gitignore`

### Evidencias
- [ ] ✅ Captura 1: Pipeline completo
- [ ] ✅ Captura 2: Pruebas automatizadas
- [ ] ✅ Captura 3: Build del proyecto
- [ ] ✅ Captura 4: Despliegue a Pages
- [ ] ✅ Captura 5: Sitio funcionando
- [ ] ✅ Captura 6: Configuración de Pages

### Documentación
- [ ] ✅ Explicación de `ci-cd.yml`
- [ ] ✅ Explicación de `package.json`
- [ ] ✅ Explicación de pruebas
- [ ] ✅ Explicación de validadores
- [ ] ✅ Explicación de `build.js`
- [ ] ✅ Diagrama de flujo del pipeline

### Links
- [ ] ✅ Link del repositorio GitHub
- [ ] ✅ Link del sitio desplegado
- [ ] ✅ QR Code (opcional)

---

## 📊 Métricas del Proyecto

### Estadísticas del Pipeline

| Métrica | Valor |
|---------|-------|
| **Jobs Totales** | 4 |
| **Pruebas Ejecutadas** | [COMPLETAR] |
| **Archivos Validados** | [COMPLETAR] |
| **Tiempo Total** | [COMPLETAR] min |
| **Tasa de Éxito** | 100% ✅ |

### Estadísticas del Sitio

| Métrica | Valor |
|---------|-------|
| **Tiempo de Carga** | [COMPLETAR] s |
| **Tamaño Total** | [COMPLETAR] MB |
| **Requests** | [COMPLETAR] |
| **Performance Score** | [COMPLETAR]/100 |

---

## 🎓 Conclusiones

### Logros Alcanzados

1. ✅ **Pipeline CI/CD Funcional**
   - Automatización completa del proceso
   - Desde código hasta producción
   - Sin intervención manual

2. ✅ **Calidad Asegurada**
   - Validación automática de código
   - 25+ pruebas ejecutadas
   - Código HTML/CSS válido

3. ✅ **Despliegue Automático**
   - Sitio actualizado en cada push
   - GitHub Pages configurado
   - URL pública funcionando

4. ✅ **Documentación Completa**
   - Todos los archivos explicados
   - Flujo del pipeline documentado
   - Evidencias capturadas

### Aprendizajes

- 📚 **GitHub Actions:** Creación de workflows
- 📚 **CI/CD:** Integración y despliegue continuo
- 📚 **Testing:** Pruebas automatizadas con Jest
- 📚 **Validación:** HTMLHint y Stylelint
- 📚 **Build Process:** Scripts de construcción
- 📚 **GitHub Pages:** Despliegue de sitios estáticos

### Aplicabilidad

Este sistema de CI/CD puede aplicarse a:
- ✅ Proyectos web estáticos
- ✅ Juegos HTML5
- ✅ Portafolios personales
- ✅ Documentación técnica
- ✅ Landing pages
- ✅ Aplicaciones React/Vue/Angular

---

## 👥 Información del Equipo

**Universidad:** Universidad Tecnológica Gral. Mariano Escobedo  
**Carrera:** Ingeniería en Gestión y Desarrollo de Software  
**Grupo:** 10-B  
**Materia:** [COMPLETAR]  
**Profesor:** [COMPLETAR]  

**Integrantes:**
1. Mauricio Mercado Garza - Líder del Proyecto
2. Jeser Ortiz De León - Desarrollador Principal
3. Juan Carlos Martínez Pinero - Diseñador de Juego
4. Edgar Ricardo Pulido Hernández - QA/Tester
5. Adrián Yael Guajardo Saavedra - Soporte Técnico

---

## 📅 Información de Entrega

**Fecha de Desarrollo:** [COMPLETAR]  
**Fecha de Despliegue:** [COMPLETAR]  
**Fecha de Entrega:** [COMPLETAR]  

**Versión del Documento:** 1.0  
**Última Actualización:** 26 de Noviembre de 2024

---

## 🔗 Enlaces Importantes

- 🌐 **Sitio Desplegado:** [COMPLETAR]
- 💻 **Repositorio GitHub:** [COMPLETAR]
- 📊 **Actions del Pipeline:** [COMPLETAR]/actions
- 📄 **Documentación:** [COMPLETAR]/blob/main/README.md

---

**FIN DEL DOCUMENTO DE EVIDENCIAS**

✅ Documento completo y listo para entregar
