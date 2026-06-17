# Taller GitHub Actions + VS Code (30 min)

Proyecto de ejemplo para aprender CI/CD con GitHub Actions desde VS Code:
workflow básico → pruebas Node.js → matriz multiplataforma → lint.

## 🎯 Objetivos
- Instalar y configurar la extensión **GitHub Actions** en VS Code.
- Crear y ejecutar un workflow básico desde VS Code.
- Añadir pruebas Node.js y una matriz multiplataforma (Ubuntu, Windows, macOS).

## 📁 Estructura del proyecto
```
.
├─ .github/workflows/ci-demo.yml   # Workflow de CI (matriz + lint)
├─ src/suma.js                     # Funciones de ejemplo
├─ test/suma.test.js               # Pruebas con el runner nativo de Node
├─ eslint.config.js                # Configuración de ESLint (lint)
└─ package.json                    # Scripts: test, lint
```

## 🧰 1. Inicio rápido
1. En VS Code, abre **Extensions** (`Ctrl+Shift+X`) y busca **GitHub Actions** (publicada por GitHub). Instálala.
2. Autentícate: panel **Accounts** (abajo a la izquierda) → *Sign in with GitHub*, o `Ctrl+Shift+P` → **GitHub: Sign in**.
3. Abre esta carpeta como repositorio y abre el panel **GitHub Actions** (icono en la barra lateral) para ver workflows, ejecuciones y logs.

## ✏️ 2. Primer workflow (versión inicial)
El taller empieza con un workflow mínimo. Si quieres reproducir esa primera etapa,
reemplaza el contenido de `.github/workflows/ci-demo.yml` por:

```yaml
name: Hola-CI
on: [push]
jobs:
  demo:
    runs-on: ubuntu-latest
    steps:
      - run: echo "¡Hola desde GH Actions!"
      - run: echo "Actuador: ${{ github.actor }}, evento: ${{ github.event_name }}"
```

Guarda, haz commit y push; mira la ejecución y los logs desde el panel de VS Code.

## 🧪 3. Pruebas Node.js
Las pruebas usan el runner integrado de Node (`node --test`), sin dependencias extra.

```bash
npm install
npm test
```

En CI, el job `test` ejecuta `actions/checkout` + `actions/setup-node@v4` (Node 18) y luego `npm install` y `npm test`.

## 🌐 4. Matriz multiplataforma
El job `test` usa una matriz para ejecutarse en los tres sistemas operativos:

```yaml
strategy:
  matrix:
    os: [ubuntu-latest, windows-latest, macos-latest]
runs-on: ${{ matrix.os }}
```

→ Ejecuta los tests en Ubuntu, Windows y macOS en paralelo.

## 🚀 5. Desafío: lint
El workflow incluye un job `lint` que ejecuta análisis de código:

```bash
npm run lint
```

### Preguntas de cierre
- **¿Qué otras acciones podrías usar?** Despliegue (`actions/deploy-pages`, deploy a un servidor o nube), publicación de paquetes (`npm publish`), análisis de seguridad (CodeQL), build de Docker, releases automáticas, notificaciones (Slack), cobertura de código.
- **¿Por qué es útil GitHub Actions para CI/CD?** Automatiza pruebas en cada push/PR, detecta errores temprano, valida en múltiples plataformas sin configurar máquinas, integra despliegues reproducibles y vive junto al código (workflows como código versionado).

## ▶️ Comandos locales
```bash
npm install   # instala dependencias (eslint)
npm test      # corre las pruebas
npm run lint  # corre el análisis de código
```

## 🔗 Recursos
- Extensión GitHub Actions para VS Code: https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-github-actions
- Documentación de GitHub Actions: https://docs.github.com/actions
- Convertir Markdown a Word: markdowntoword.net · GroupDocs · Pandoc (`pandoc README.md -o README.docx`)
