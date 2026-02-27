# FEID — FERXXO · Sitio Web React

## 🚀 Cómo correr el proyecto

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
```

## 📁 Estructura del proyecto

```
feid-react/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              → Entry point
    ├── App.jsx               → Componente raíz
    ├── data/
    │   └── index.js          → Datos: collabs, albums, milestones
    ├── styles/
    │   └── globals.css       → Variables CSS y estilos globales
    └── components/
        ├── Cursor.jsx        → Cursor personalizado animado
        ├── Nav.jsx           → Barra de navegación fija
        ├── Hero.jsx          → Sección hero principal
        ├── Marquee.jsx       → Banda de canciones animada
        ├── Carrera.jsx       → Biografía e hitos de carrera
        ├── Collabs.jsx       → Grid de colaboraciones con fotos
        ├── Albumes.jsx       → Carrusel de álbumes con portadas
        ├── FeidVsFerxxo.jsx  → Sección FEID vs FERXXO
        └── Footer.jsx        → Pie de página
```

## 🛠 Tecnologías

- **React 18** con hooks
- **Vite** como bundler
- **CSS-in-JS** con inline styles + globals.css
- **Google Fonts**: Bebas Neue, Space Mono, Archivo Black
