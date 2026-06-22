# 🎓 Generador de Certificados

Web app minimalista en colores pastel para generar certificados de reconocimiento académico. Sin dependencias, funciona abriendo directamente `index.html` en el navegador.

## ✨ Características

- Diseño pastel minimalista con glassmorphism
- Vista previa en tiempo real del certificado
- Carga de logo de la organización
- Impresión / exportación a PDF directa desde el navegador
- Sin frameworks ni dependencias — HTML, CSS y JS puro

## 📁 Estructura del proyecto

```
certificados/
├── index.html        # Estructura principal
├── css/
│   └── styles.css    # Todos los estilos
├── js/
│   └── app.js        # Lógica de la app
└── README.md
```

## 🚀 Cómo usar

### Opción 1 — Abrir directo
Doble clic en `index.html` y se abre en el navegador.

### Opción 2 — Con VS Code + Live Server (recomendado)
1. Abrir la carpeta del proyecto en VS Code
2. Instalar la extensión **Live Server** (si no la tenés)
3. Clic derecho en `index.html` → **Open with Live Server**
4. Se abre en `http://localhost:5500`

### Generar PDF
Completá los datos, luego hacé clic en **⎙ Imprimir / PDF**.  
En el diálogo de impresión elegí **"Guardar como PDF"** — el panel lateral se oculta automáticamente.

## 🌐 Publicar en GitHub Pages

```bash
# 1. Inicializar repositorio
git init
git add .
git commit -m "first commit"

# 2. Subir a GitHub (reemplazá con tu usuario y nombre de repo)
git remote add origin https://github.com/TU_USUARIO/certificados.git
git branch -M main
git push -u origin main

# 3. Activar GitHub Pages
# GitHub → tu repo → Settings → Pages → Branch: main → / (root) → Save
# Tu app estará en: https://TU_USUARIO.github.io/certificados/
```

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, gradientes, backdrop-filter, animaciones)
- JavaScript ES6 vanilla
- Google Fonts: Cormorant Garamond, Playfair Display, Jost
